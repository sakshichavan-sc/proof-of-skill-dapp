import { isConnected, getAddress, signTransaction, setAllowed, isAllowed, requestAccess } from '@stellar/freighter-api';

export interface WalletState {
  connected: boolean;
  publicKey: string | null;
  loading: boolean;
}

export const checkFreighterInstalled = async (): Promise<boolean> => {
  try {
    const result = await isConnected();
    return result.isConnected;
  } catch {
    return false;
  }
};

export const connectWallet = async (): Promise<string | null> => {
  try {
    const installed = await checkFreighterInstalled();
    if (!installed) {
      window.open('https://www.freighter.app/', '_blank');
      return null;
    }
    const allowed = await isAllowed();
    if (!allowed.isAllowed) {
      await requestAccess();
    }
    const result = await getAddress();
    return result.address || null;
  } catch (error) {
    console.error('Wallet connection failed:', error);
    return null;
  }
};

export const truncateAddress = (address: string): string => {
  if (!address) return '';
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
};

// Challenge types
export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  xpReward: number;
  tokenReward: number;
  deadline: string;
  participants: number;
  maxParticipants: number;
  skills: string[];
  status: 'active' | 'completed' | 'expired';
}

export interface Submission {
  id: string;
  challengeId: string;
  userId: string;
  githubUrl: string;
  description: string;
  aiScore: number | null;
  status: 'pending' | 'verified' | 'rejected';
  submittedAt: string;
  reward: number;
}

export interface UserProfile {
  publicKey: string;
  displayName: string;
  totalXP: number;
  level: number;
  streak: number;
  completedChallenges: number;
  badges: Badge[];
  rank: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earnedAt: string;
}

// Mock data
export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: '1',
    title: 'Build a Token Swap Interface',
    description: 'Create a functional token swap UI using Stellar SDK. Must support at least 2 token pairs with real-time price fetching.',
    difficulty: 'intermediate',
    category: 'DeFi',
    xpReward: 500,
    tokenReward: 25,
    deadline: '2026-04-15',
    participants: 23,
    maxParticipants: 50,
    skills: ['React', 'Stellar SDK', 'TypeScript'],
    status: 'active',
  },
  {
    id: '2',
    title: 'Smart Contract: Escrow System',
    description: 'Write a Soroban smart contract implementing a trustless escrow system with dispute resolution mechanism.',
    difficulty: 'advanced',
    category: 'Smart Contracts',
    xpReward: 1000,
    tokenReward: 50,
    deadline: '2026-04-20',
    participants: 12,
    maxParticipants: 30,
    skills: ['Rust', 'Soroban', 'Stellar'],
    status: 'active',
  },
  {
    id: '3',
    title: 'Stellar Wallet Dashboard',
    description: 'Build a comprehensive wallet dashboard showing balances, transaction history, and asset management.',
    difficulty: 'beginner',
    category: 'Frontend',
    xpReward: 250,
    tokenReward: 10,
    deadline: '2026-04-10',
    participants: 45,
    maxParticipants: 100,
    skills: ['React', 'CSS', 'API Integration'],
    status: 'active',
  },
  {
    id: '4',
    title: 'NFT Minting on Stellar',
    description: 'Create an NFT minting dApp on Stellar with metadata storage and gallery view.',
    difficulty: 'intermediate',
    category: 'NFT',
    xpReward: 600,
    tokenReward: 30,
    deadline: '2026-04-25',
    participants: 18,
    maxParticipants: 40,
    skills: ['Soroban', 'IPFS', 'React'],
    status: 'active',
  },
  {
    id: '5',
    title: 'DAO Voting System',
    description: 'Implement a decentralized voting system with proposal creation, weighted voting, and result execution.',
    difficulty: 'advanced',
    category: 'Governance',
    xpReward: 1200,
    tokenReward: 60,
    deadline: '2026-04-30',
    participants: 8,
    maxParticipants: 25,
    skills: ['Soroban', 'Rust', 'React'],
    status: 'active',
  },
  {
    id: '6',
    title: 'Cross-Border Payment App',
    description: 'Build a cross-border payment application utilizing Stellar anchors and path payments.',
    difficulty: 'intermediate',
    category: 'Payments',
    xpReward: 700,
    tokenReward: 35,
    deadline: '2026-04-18',
    participants: 31,
    maxParticipants: 60,
    skills: ['Stellar SDK', 'Node.js', 'React'],
    status: 'active',
  },
];

export const MOCK_LEADERBOARD: UserProfile[] = [
  { publicKey: 'GBXYZ...1234', displayName: 'StellarDev01', totalXP: 8500, level: 12, streak: 15, completedChallenges: 24, badges: [], rank: 1 },
  { publicKey: 'GCABC...5678', displayName: 'BlockchainNinja', totalXP: 7200, level: 10, streak: 12, completedChallenges: 20, badges: [], rank: 2 },
  { publicKey: 'GDEFG...9012', displayName: 'RustMaster', totalXP: 6800, level: 9, streak: 8, completedChallenges: 18, badges: [], rank: 3 },
  { publicKey: 'GHIJK...3456', displayName: 'Web3Builder', totalXP: 5500, level: 8, streak: 20, completedChallenges: 15, badges: [], rank: 4 },
  { publicKey: 'GLMNO...7890', displayName: 'CryptoLearner', totalXP: 4200, level: 7, streak: 5, completedChallenges: 12, badges: [], rank: 5 },
];
