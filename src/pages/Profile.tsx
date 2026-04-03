import { motion } from 'framer-motion';
import { Trophy, Flame, Target, Star, Award, Github, ExternalLink, Shield, Hash } from 'lucide-react';
import { truncateAddress } from '@/lib/wallet';
import { getSubmissionsByWallet, getStellarExplorerUrl } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CONTRACT_ID } from '@/lib/contract';

interface ProfileProps {
  walletAddress: string | null;
}

const badgeTierColors = {
  excellence: 'text-accent',
  intermediate: 'text-primary',
  beginner: 'text-muted-foreground',
};

const Profile = ({ walletAddress }: ProfileProps) => {
  const submissions = walletAddress ? getSubmissionsByWallet(walletAddress) : [];
  const totalScore = submissions.reduce((a, s) => a + s.evaluation.score, 0);
  const avgScore = submissions.length ? Math.round(totalScore / submissions.length) : 0;
  const excellenceBadges = submissions.filter((s) => s.badge.tier === 'excellence').length;

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="glass-card p-8 mb-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center glow-border">
                <span className="text-3xl font-bold gradient-text">
                  {walletAddress ? walletAddress.slice(0, 2) : '??'}
                </span>
              </div>
              <div className="text-center sm:text-left flex-1">
                <h1 className="text-2xl font-bold">Skill Profile</h1>
                {walletAddress ? (
                  <p className="text-sm font-mono text-primary mt-1">{truncateAddress(walletAddress)}</p>
                ) : (
                  <p className="text-sm text-muted-foreground mt-1">Connect wallet to view your profile</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">Verifiable on-chain resume</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                <Shield className="w-3.5 h-3.5 text-primary" />
                Stellar Testnet
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { icon: Target, label: 'Submissions', value: submissions.length },
              { icon: Star, label: 'Avg Score', value: avgScore },
              { icon: Trophy, label: 'Excellence', value: excellenceBadges },
              { icon: Flame, label: 'Total Points', value: totalScore },
            ].map(({ icon: Icon, label, value }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-4 text-center">
                <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-xl font-bold">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </motion.div>
            ))}
          </div>

          {/* Badges earned */}
          {submissions.length > 0 && (
            <div className="glass-card p-6 mb-6">
              <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" /> Badges (On-Chain)
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {submissions.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="glass-card-hover p-4 text-center glow-border"
                  >
                    <Award className={`w-8 h-8 mx-auto mb-2 ${badgeTierColors[s.badge.tier]}`} />
                    <div className={`font-medium text-sm ${badgeTierColors[s.badge.tier]}`}>{s.badge.badgeName}</div>
                    <div className="text-xs text-muted-foreground mt-1">Score: {s.evaluation.score}/100</div>
                    <div className="text-xs text-muted-foreground capitalize">{s.projectType}</div>
                    {s.txHash && (
                      <a
                        href={getStellarExplorerUrl(s.txHash)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1 text-xs text-primary mt-2 hover:underline"
                      >
                        <Hash className="w-3 h-3" /> {s.txHash.slice(0, 8)}...
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground font-mono mt-4">
                Stored on contract: {CONTRACT_ID.slice(0, 12)}...
              </p>
            </div>
          )}

          {/* Submitted Projects */}
          {submissions.length > 0 ? (
            <div className="glass-card p-6">
              <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Github className="w-5 h-5 text-primary" /> Submitted Projects
              </h2>
              <div className="space-y-4">
                {submissions.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="glass-card p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <Badge variant="outline" className="text-xs capitalize bg-primary/10 text-primary border-primary/30 mb-2">
                          {s.projectType}
                        </Badge>
                        <p className="text-sm line-clamp-2">{s.description}</p>
                      </div>
                      <div className="text-right ml-4">
                        <div className={`text-2xl font-bold ${s.evaluation.score >= 80 ? 'text-primary' : s.evaluation.score >= 60 ? 'text-accent' : 'text-muted-foreground'}`}>
                          {s.evaluation.score}
                        </div>
                        <div className="text-xs text-muted-foreground">/100</div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground italic mb-3">"{s.evaluation.feedback}"</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground">
                          {new Date(s.submittedAt).toLocaleDateString()}
                        </span>
                        {s.txHash && (
                          <a
                            href={getStellarExplorerUrl(s.txHash)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs font-mono text-primary hover:underline"
                          >
                            <Hash className="w-3 h-3" /> Tx Proof
                          </a>
                        )}
                      </div>
                      <Button variant="ghost" size="sm" asChild className="text-primary h-7 px-2">
                        <a href={s.githubUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3.5 h-3.5 mr-1" /> GitHub
                        </a>
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <Target className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-semibold mb-1">No Submissions Yet</h3>
              <p className="text-sm text-muted-foreground">Submit your first project to start building your on-chain skill profile.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
