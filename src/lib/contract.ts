// Deployed Soroban Contract Configuration
export const CONTRACT_ID = 'CATPKEFGXKLDZ3GBYP37W5QORPG2NMBBOVPTSI4CZ3LIUJESCNASJERT';
export const ADMIN_ADDRESS = 'GDPUBRO5UMXRIJBGIW5G7YCVBTUDDXOHCFX74WKL7LUCLKABOMKE4XRA';
export const NETWORK = 'TESTNET';
export const NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015';
export const SOROBAN_RPC_URL = 'https://soroban-testnet.stellar.org';
export const HORIZON_URL = 'https://horizon-testnet.stellar.org';

// Badge determination logic based on score + project type
export type ProjectType = 'academic' | 'personal' | 'opensource';

export interface BadgeResult {
  badgeName: string;
  tier: 'excellence' | 'intermediate' | 'beginner';
}

export const determineBadge = (score: number, projectType: ProjectType): BadgeResult => {
  if (score >= 80) {
    const badges: Record<ProjectType, string> = {
      academic: 'Academic Excellence',
      personal: 'Project Builder',
      opensource: 'Open Source Contributor',
    };
    return { badgeName: badges[projectType], tier: 'excellence' };
  }
  if (score >= 60) {
    const badges: Record<ProjectType, string> = {
      academic: 'Academic Learner',
      personal: 'Emerging Builder',
      opensource: 'Contributor',
    };
    return { badgeName: badges[projectType], tier: 'intermediate' };
  }
  return { badgeName: 'Beginner', tier: 'beginner' };
};

// AI Evaluation criteria by project type
export const evaluationCriteria: Record<ProjectType, string[]> = {
  academic: ['Completeness', 'Structure', 'Relevance'],
  personal: ['Creativity', 'Functionality', 'Effort'],
  opensource: ['Contribution Quality', 'Commits', 'Impact'],
};

// Simulated AI evaluation
export interface AIEvaluation {
  score: number;
  feedback: string;
  authenticity: boolean;
  criteria: { name: string; score: number }[];
}

export const simulateAIEvaluation = async (
  githubUrl: string,
  description: string,
  projectType: ProjectType
): Promise<AIEvaluation> => {
  // Simulate processing delay
  await new Promise((r) => setTimeout(r, 2500));

  const criteria = evaluationCriteria[projectType];
  const criteriaScores = criteria.map((name) => ({
    name,
    score: Math.floor(Math.random() * 25) + 65, // 65-89
  }));

  const avgScore = Math.round(criteriaScores.reduce((s, c) => s + c.score, 0) / criteriaScores.length);

  const feedbackTemplates: Record<ProjectType, string[]> = {
    academic: [
      'Well-structured academic project with clear methodology.',
      'Good research foundation, code organization could be improved.',
      'Solid academic work demonstrating strong understanding of concepts.',
    ],
    personal: [
      'Creative implementation with good attention to user experience.',
      'Functional project showing real problem-solving skills.',
      'Impressive personal project with clean code architecture.',
    ],
    opensource: [
      'Meaningful contributions that improve the project significantly.',
      'Quality commits with good documentation and test coverage.',
      'Impactful open source work benefiting the community.',
    ],
  };

  const feedbacks = feedbackTemplates[projectType];

  return {
    score: avgScore,
    feedback: feedbacks[Math.floor(Math.random() * feedbacks.length)],
    authenticity: avgScore >= 50,
    criteria: criteriaScores,
  };
};
