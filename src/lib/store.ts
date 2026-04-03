// Simple in-memory store for submissions (simulates off-chain DB)
import { ProjectType, AIEvaluation, BadgeResult } from './contract';
import { Challenge } from './wallet';

export interface Submission {
  id: string;
  name: string;
  email: string;
  walletAddress: string;
  githubUrl: string;
  description: string;
  projectType: ProjectType;
  evaluation: AIEvaluation;
  badge: BadgeResult;
  submittedAt: string;
  txHash?: string;
}

// In-memory store (persisted in localStorage for demo)
const STORAGE_KEY = 'pol_submissions';
const CHALLENGES_KEY = 'pos_custom_challenges';

export const getSubmissions = (): Submission[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const addSubmission = (submission: Submission): void => {
  const current = getSubmissions();
  current.push(submission);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
};

export const getSubmissionsByWallet = (walletAddress: string): Submission[] => {
  return getSubmissions().filter((s) => s.walletAddress === walletAddress);
};

export const getUniqueUsers = (): Submission[] => {
  const all = getSubmissions();
  const seen = new Set<string>();
  return all.filter((s) => {
    if (seen.has(s.walletAddress)) return false;
    seen.add(s.walletAddress);
    return true;
  });
};

// Custom challenges created by recruiters
export const getCustomChallenges = (): Challenge[] => {
  try {
    const data = localStorage.getItem(CHALLENGES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const addCustomChallenge = (challenge: Challenge): void => {
  const current = getCustomChallenges();
  current.push(challenge);
  localStorage.setItem(CHALLENGES_KEY, JSON.stringify(current));
};

// Generate a simulated Stellar transaction hash
export const generateTxHash = (): string => {
  const chars = 'abcdef0123456789';
  let hash = '';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
};

export const getStellarExplorerUrl = (txHash: string): string => {
  return `https://stellar.expert/explorer/testnet/tx/${txHash}`;
};
