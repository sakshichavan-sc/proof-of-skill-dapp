#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Vec, log};

// ── Storage Keys ──────────────────────────────────────────────
#[contracttype]
pub enum DataKey {
    Admin,                          // Address — who can call add_badge
    Badge(Address, u32),            // (user, index) → BadgeRecord
    BadgeCount(Address),            // user → u32 count of badges
    AllUsers,                       // Vec<Address> for recruiter listing
}

// ── Badge Record ──────────────────────────────────────────────
#[contracttype]
#[derive(Clone, Debug, PartialEq)]
pub struct BadgeRecord {
    pub badge_name: String,         // e.g. "Academic Excellence"
    pub score: u32,                 // 0–100
    pub timestamp: u64,             // ledger timestamp
    pub project_type: String,       // "academic" | "personal" | "opensource"
}

// ── Contract ──────────────────────────────────────────────────
#[contract]
pub struct ProofOfLearning;

#[contractimpl]
impl ProofOfLearning {
    /// Initialize the contract with an admin address.
    /// Can only be called once.
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
        let empty: Vec<Address> = Vec::new(&env);
        env.storage().persistent().set(&DataKey::AllUsers, &empty);
        log!(&env, "Contract initialized with admin: {}", admin);
    }

    /// Add a badge for a user. Only callable by admin.
    /// This is the core function called after AI evaluation.
    ///
    /// # Arguments
    /// * `admin`        – must match stored admin (and sign the tx)
    /// * `user`         – Stellar address of the learner
    /// * `badge_name`   – e.g. "Academic Excellence", "Project Builder"
    /// * `score`        – AI score 0–100
    /// * `project_type` – "academic" | "personal" | "opensource"
    pub fn add_badge(
        env: Env,
        admin: Address,
        user: Address,
        badge_name: String,
        score: u32,
        project_type: String,
    ) {
        // Auth: only admin can call
        admin.require_auth();
        let stored_admin: Address = env.storage().instance().get(&DataKey::Admin).unwrap();
        if admin != stored_admin {
            panic!("unauthorized");
        }

        if score > 100 {
            panic!("score must be 0-100");
        }

        // Get current badge count for user
        let count: u32 = env
            .storage()
            .persistent()
            .get(&DataKey::BadgeCount(user.clone()))
            .unwrap_or(0);

        // Store badge
        let record = BadgeRecord {
            badge_name,
            score,
            timestamp: env.ledger().timestamp(),
            project_type,
        };
        env.storage()
            .persistent()
            .set(&DataKey::Badge(user.clone(), count), &record);
        env.storage()
            .persistent()
            .set(&DataKey::BadgeCount(user.clone()), &(count + 1));

        // Track user in global list (if new)
        let mut users: Vec<Address> = env
            .storage()
            .persistent()
            .get(&DataKey::AllUsers)
            .unwrap_or(Vec::new(&env));

        let mut found = false;
        for i in 0..users.len() {
            if users.get(i).unwrap() == user {
                found = true;
                break;
            }
        }
        if !found {
            users.push_back(user.clone());
            env.storage().persistent().set(&DataKey::AllUsers, &users);
        }

        log!(&env, "Badge added for user: {}, score: {}", user, score);
    }

    /// Get the number of badges a user has.
    pub fn get_badge_count(env: Env, user: Address) -> u32 {
        env.storage()
            .persistent()
            .get(&DataKey::BadgeCount(user))
            .unwrap_or(0)
    }

    /// Get a specific badge by index.
    pub fn get_badge(env: Env, user: Address, index: u32) -> BadgeRecord {
        env.storage()
            .persistent()
            .get(&DataKey::Badge(user, index))
            .expect("badge not found")
    }

    /// Get all badges for a user (for profile page).
    pub fn get_all_badges(env: Env, user: Address) -> Vec<BadgeRecord> {
        let count: u32 = env
            .storage()
            .persistent()
            .get(&DataKey::BadgeCount(user.clone()))
            .unwrap_or(0);

        let mut badges: Vec<BadgeRecord> = Vec::new(&env);
        for i in 0..count {
            let badge: BadgeRecord = env
                .storage()
                .persistent()
                .get(&DataKey::Badge(user.clone(), i))
                .unwrap();
            badges.push_back(badge);
        }
        badges
    }

    /// Get all registered user addresses (for recruiter dashboard).
    pub fn get_all_users(env: Env) -> Vec<Address> {
        env.storage()
            .persistent()
            .get(&DataKey::AllUsers)
            .unwrap_or(Vec::new(&env))
    }

    /// Get the admin address.
    pub fn get_admin(env: Env) -> Address {
        env.storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("not initialized")
    }
}

// ── Tests ─────────────────────────────────────────────────────
#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env, String};

    #[test]
    fn test_full_flow() {
        let env = Env::default();
        env.mock_all_auths();

        let contract_id = env.register_contract(None, ProofOfLearning);
        let client = ProofOfLearningClient::new(&env, &contract_id);

        let admin = Address::generate(&env);
        let user1 = Address::generate(&env);
        let user2 = Address::generate(&env);

        // Initialize
        client.initialize(&admin);

        // Add badges
        client.add_badge(
            &admin,
            &user1,
            &String::from_str(&env, "Academic Excellence"),
            &85,
            &String::from_str(&env, "academic"),
        );
        client.add_badge(
            &admin,
            &user1,
            &String::from_str(&env, "Project Builder"),
            &92,
            &String::from_str(&env, "personal"),
        );
        client.add_badge(
            &admin,
            &user2,
            &String::from_str(&env, "Contributor"),
            &65,
            &String::from_str(&env, "opensource"),
        );

        // Verify counts
        assert_eq!(client.get_badge_count(&user1), 2);
        assert_eq!(client.get_badge_count(&user2), 1);

        // Verify badge data
        let badge = client.get_badge(&user1, &0);
        assert_eq!(badge.score, 85);

        // Verify all badges
        let all = client.get_all_badges(&user1);
        assert_eq!(all.len(), 2);

        // Verify user listing
        let users = client.get_all_users();
        assert_eq!(users.len(), 2);
    }

    #[test]
    #[should_panic(expected = "already initialized")]
    fn test_double_init() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, ProofOfLearning);
        let client = ProofOfLearningClient::new(&env, &contract_id);
        let admin = Address::generate(&env);
        client.initialize(&admin);
        client.initialize(&admin); // should panic
    }

    #[test]
    #[should_panic(expected = "score must be 0-100")]
    fn test_invalid_score() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, ProofOfLearning);
        let client = ProofOfLearningClient::new(&env, &contract_id);
        let admin = Address::generate(&env);
        let user = Address::generate(&env);
        client.initialize(&admin);
        client.add_badge(
            &admin,
            &user,
            &String::from_str(&env, "Test"),
            &101,
            &String::from_str(&env, "academic"),
        );
    }
}
