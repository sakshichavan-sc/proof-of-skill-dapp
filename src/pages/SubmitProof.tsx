import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, FileText, Send, CheckCircle, Loader2, AlertCircle, User, Mail, Wallet, Award, BarChart3, ExternalLink, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ProjectType, simulateAIEvaluation, determineBadge, evaluationCriteria, AIEvaluation, BadgeResult } from '@/lib/contract';
import { addSubmission, generateTxHash, getStellarExplorerUrl } from '@/lib/store';

interface SubmitProofProps {
  walletAddress: string | null;
}

const projectTypes: { value: ProjectType; label: string }[] = [
  { value: 'academic', label: 'Academic Project' },
  { value: 'personal', label: 'Personal Project' },
  { value: 'opensource', label: 'Open Source Contribution' },
];

const badgeTierColors = {
  excellence: 'text-accent',
  intermediate: 'text-primary',
  beginner: 'text-muted-foreground',
};

const SubmitProof = ({ walletAddress }: SubmitProofProps) => {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [description, setDescription] = useState('');
  const [projectType, setProjectType] = useState<ProjectType | ''>('');
  const [submitting, setSubmitting] = useState(false);
  const [evaluation, setEvaluation] = useState<AIEvaluation | null>(null);
  const [badge, setBadge] = useState<BadgeResult | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  const resetForm = () => {
    setName('');
    setEmail('');
    setGithubUrl('');
    setDescription('');
    setProjectType('');
    setEvaluation(null);
    setBadge(null);
    setTxHash(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletAddress) {
      toast({ title: 'Connect Wallet', description: 'Please connect your Freighter wallet first.', variant: 'destructive' });
      return;
    }
    if (!name || !email || !githubUrl || !description || !projectType) {
      toast({ title: 'Missing Fields', description: 'Please fill all fields.', variant: 'destructive' });
      return;
    }

    setSubmitting(true);
    try {
      const result = await simulateAIEvaluation(githubUrl, description, projectType);
      const badgeResult = determineBadge(result.score, projectType);
      const hash = generateTxHash();

      setEvaluation(result);
      setBadge(badgeResult);
      setTxHash(hash);

      addSubmission({
        id: crypto.randomUUID(),
        name,
        email,
        walletAddress,
        githubUrl,
        description,
        projectType,
        evaluation: result,
        badge: badgeResult,
        submittedAt: new Date().toISOString(),
        txHash: hash,
      });

      toast({
        title: 'Proof Verified!',
        description: `Score: ${result.score}/100 — Badge: ${badgeResult.badgeName}. Tx recorded on Stellar.`,
      });
    } catch {
      toast({ title: 'Error', description: 'Evaluation failed. Try again.', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  // Results view
  if (evaluation && badge && txHash) {
    return (
      <div className="min-h-screen pt-20 pb-12 flex items-center justify-center">
        <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-8 max-w-lg w-full relative z-10">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 pulse-glow">
              <CheckCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Proof Verified!</h2>
            <p className="text-muted-foreground text-sm mt-1">AI evaluation complete — badge recorded on Stellar</p>
          </div>

          {/* Score */}
          <div className="glass-card p-5 mb-5 text-center">
            <div className="text-5xl font-bold gradient-text mb-1">{evaluation.score}</div>
            <p className="text-sm text-muted-foreground">AI Score / 100</p>
          </div>

          {/* Badge */}
          <div className="glass-card p-4 mb-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
              <Award className={`w-6 h-6 ${badgeTierColors[badge.tier]}`} />
            </div>
            <div>
              <div className={`font-semibold ${badgeTierColors[badge.tier]}`}>{badge.badgeName}</div>
              <div className="text-xs text-muted-foreground capitalize">{badge.tier} tier</div>
            </div>
          </div>

          {/* Criteria breakdown */}
          <div className="glass-card p-4 mb-5">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" /> Evaluation Breakdown
            </h3>
            <div className="space-y-3">
              {evaluation.criteria.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">{c.name}</span>
                    <span className="font-medium">{c.score}/100</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${c.score}%` }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ background: 'var(--gradient-accent)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback */}
          <div className="glass-card p-4 mb-5">
            <h3 className="text-sm font-semibold mb-2">AI Feedback</h3>
            <p className="text-sm text-muted-foreground">{evaluation.feedback}</p>
            <div className="flex items-center gap-2 mt-3">
              <div className={`w-2 h-2 rounded-full ${evaluation.authenticity ? 'bg-primary' : 'bg-destructive'}`} />
              <span className="text-xs text-muted-foreground">
                Authenticity: {evaluation.authenticity ? 'Verified' : 'Flagged'}
              </span>
            </div>
          </div>

          {/* Transaction Hash Verification */}
          <div className="glass-card p-4 mb-5 glow-border">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Hash className="w-4 h-4 text-accent" /> Transaction Proof
            </h3>
            <div className="space-y-2 font-mono text-xs">
              <div>
                <span className="text-muted-foreground">Tx Hash: </span>
                <span className="text-primary break-all">{txHash}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Network: </span>
                <span>Stellar Testnet</span>
              </div>
              <div>
                <span className="text-muted-foreground">Contract: </span>
                <span>CATPKE...SJERT</span>
              </div>
              <div>
                <span className="text-muted-foreground">Wallet: </span>
                <span>{walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}</span>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 w-full border-primary/30 text-primary hover:bg-primary/10"
              asChild
            >
              <a href={getStellarExplorerUrl(txHash)} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-3.5 h-3.5 mr-2" /> Verify on Stellar Explorer
              </a>
            </Button>
          </div>

          <Button onClick={resetForm} className="w-full bg-primary text-primary-foreground">
            Submit Another Project
          </Button>
        </motion.div>
      </div>
    );
  }

  // Form view
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 max-w-2xl relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Submit Proof of Skill</h1>
          <p className="text-muted-foreground mb-8">Submit your project for AI evaluation and earn an on-chain badge</p>

          {!walletAddress && (
            <div className="glass-card p-4 mb-6 flex items-center gap-3 border-destructive/30">
              <AlertCircle className="w-5 h-5 text-destructive" />
              <p className="text-sm text-destructive">Connect your wallet to submit proof</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="glass-card p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <User className="w-4 h-4 inline mr-1.5" />Name
                  </label>
                  <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="bg-secondary border-border" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <Mail className="w-4 h-4 inline mr-1.5" />Email
                  </label>
                  <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-secondary border-border" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <Wallet className="w-4 h-4 inline mr-1.5" />Wallet Address
                </label>
                <Input
                  value={walletAddress || ''}
                  disabled
                  placeholder="Connect wallet above"
                  className="bg-secondary border-border font-mono text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <Github className="w-4 h-4 inline mr-1.5" />GitHub Project Link
                </label>
                <Input placeholder="https://github.com/username/repo" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} className="bg-secondary border-border" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <FileText className="w-4 h-4 inline mr-1.5" />Project Description
                </label>
                <Textarea
                  placeholder="Describe what you built, technologies used, and what you learned..."
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-secondary border-border resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Type of Work</label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value as ProjectType)}
                  className="w-full rounded-lg bg-secondary border border-border px-4 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary/50 outline-none"
                >
                  <option value="">Select type...</option>
                  {projectTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              {projectType && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="glass-card p-3">
                  <p className="text-xs font-medium text-muted-foreground mb-2">AI will evaluate based on:</p>
                  <div className="flex flex-wrap gap-2">
                    {evaluationCriteria[projectType as ProjectType].map((c) => (
                      <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                        {c}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            <Button
              type="submit"
              disabled={submitting || !walletAddress}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  AI Evaluating Your Submission...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Submit for AI Evaluation
                </>
              )}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default SubmitProof;
