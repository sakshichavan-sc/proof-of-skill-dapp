import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Award, Users, BarChart3, ExternalLink, Plus, X, Hash } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getSubmissions, Submission, addCustomChallenge, getCustomChallenges, getStellarExplorerUrl } from '@/lib/store';
import { truncateAddress } from '@/lib/wallet';
import { CONTRACT_ID } from '@/lib/contract';
import { Challenge } from '@/lib/wallet';
import { useToast } from '@/hooks/use-toast';

const badgeColors: Record<string, string> = {
  'Academic Excellence': 'bg-accent/20 text-accent border-accent/30',
  'Project Builder': 'bg-primary/20 text-primary border-primary/30',
  'Open Source Contributor': 'bg-primary/20 text-primary border-primary/30',
  'Academic Learner': 'bg-accent/10 text-accent/80 border-accent/20',
  'Emerging Builder': 'bg-primary/10 text-primary/80 border-primary/20',
  'Contributor': 'bg-primary/10 text-primary/80 border-primary/20',
  'Beginner': 'bg-secondary text-muted-foreground border-border',
};

const RecruiterDashboard = () => {
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [filterBadge, setFilterBadge] = useState('');
  const [filterType, setFilterType] = useState('');
  const [minScore, setMinScore] = useState(0);
  const [showCreateChallenge, setShowCreateChallenge] = useState(false);

  // Challenge creation form
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('DeFi');
  const [newDifficulty, setNewDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [newXp, setNewXp] = useState(500);
  const [newToken, setNewToken] = useState(25);
  const [newSkills, setNewSkills] = useState('');

  const submissions = getSubmissions();

  const allBadges = useMemo(() => [...new Set(submissions.map((s) => s.badge.badgeName))], [submissions]);
  const allTypes = useMemo(() => [...new Set(submissions.map((s) => s.projectType))], [submissions]);

  const filtered = useMemo(() => {
    return submissions.filter((s) => {
      if (search && !s.name.toLowerCase().includes(search.toLowerCase()) && !s.walletAddress.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterBadge && s.badge.badgeName !== filterBadge) return false;
      if (filterType && s.projectType !== filterType) return false;
      if (s.evaluation.score < minScore) return false;
      return true;
    });
  }, [submissions, search, filterBadge, filterType, minScore]);

  const stats = useMemo(() => ({
    total: submissions.length,
    uniqueUsers: new Set(submissions.map((s) => s.walletAddress)).size,
    avgScore: submissions.length ? Math.round(submissions.reduce((a, s) => a + s.evaluation.score, 0) / submissions.length) : 0,
  }), [submissions]);

  const handleCreateChallenge = () => {
    if (!newTitle || !newDesc) {
      toast({ title: 'Missing Fields', description: 'Title and description are required.', variant: 'destructive' });
      return;
    }
    const challenge: Challenge = {
      id: crypto.randomUUID(),
      title: newTitle,
      description: newDesc,
      difficulty: newDifficulty,
      category: newCategory,
      xpReward: newXp,
      tokenReward: newToken,
      deadline: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      participants: 0,
      maxParticipants: 50,
      skills: newSkills.split(',').map((s) => s.trim()).filter(Boolean),
      status: 'active',
    };
    addCustomChallenge(challenge);
    toast({ title: 'Challenge Created!', description: `"${newTitle}" is now live on the Challenges page.` });
    setNewTitle('');
    setNewDesc('');
    setNewSkills('');
    setShowCreateChallenge(false);
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold">Recruiter Dashboard</h1>
            <div className="flex items-center gap-3">
              <Button
                onClick={() => setShowCreateChallenge(!showCreateChallenge)}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                size="sm"
              >
                {showCreateChallenge ? <X className="w-4 h-4 mr-1" /> : <Plus className="w-4 h-4 mr-1" />}
                {showCreateChallenge ? 'Cancel' : 'Create Challenge'}
              </Button>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 font-mono text-xs">
                Contract: {CONTRACT_ID.slice(0, 8)}...
              </Badge>
            </div>
          </div>
          <p className="text-muted-foreground mb-8">Discover verified talent with on-chain skill records</p>

          {/* Create Challenge Form */}
          {showCreateChallenge && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="glass-card p-6 mb-6 glow-border">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-accent" /> Create New Challenge
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Title</label>
                  <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Challenge title" className="bg-secondary border-border" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Category</label>
                  <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="w-full rounded-lg bg-secondary border border-border px-3 py-2 text-sm text-foreground outline-none">
                    {['DeFi', 'Smart Contracts', 'Frontend', 'NFT', 'Governance', 'Payments'].map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs text-muted-foreground mb-1 block">Description</label>
                  <Textarea value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Describe the challenge..." rows={3} className="bg-secondary border-border resize-none" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Difficulty</label>
                  <select value={newDifficulty} onChange={(e) => setNewDifficulty(e.target.value as any)} className="w-full rounded-lg bg-secondary border border-border px-3 py-2 text-sm text-foreground outline-none">
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Skills (comma-separated)</label>
                  <Input value={newSkills} onChange={(e) => setNewSkills(e.target.value)} placeholder="React, Rust, Soroban" className="bg-secondary border-border" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">XP Reward</label>
                  <Input type="number" value={newXp} onChange={(e) => setNewXp(Number(e.target.value))} className="bg-secondary border-border" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">XLM Reward</label>
                  <Input type="number" value={newToken} onChange={(e) => setNewToken(Number(e.target.value))} className="bg-secondary border-border" />
                </div>
              </div>
              <Button onClick={handleCreateChallenge} className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                <Plus className="w-4 h-4 mr-2" /> Publish Challenge
              </Button>
            </motion.div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { icon: Users, label: 'Verified Users', value: stats.uniqueUsers },
              { icon: Award, label: 'Badges Issued', value: stats.total },
              { icon: BarChart3, label: 'Avg Score', value: stats.avgScore },
            ].map(({ icon: Icon, label, value }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5 text-center">
                <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <div className="glass-card p-5 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold">Filters</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Search</label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Name or wallet..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-secondary border-border pl-9" />
                </div>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Badge</label>
                <select value={filterBadge} onChange={(e) => setFilterBadge(e.target.value)} className="w-full rounded-lg bg-secondary border border-border px-3 py-2 text-sm text-foreground outline-none">
                  <option value="">All badges</option>
                  {allBadges.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Type of Work</label>
                <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="w-full rounded-lg bg-secondary border border-border px-3 py-2 text-sm text-foreground outline-none capitalize">
                  <option value="">All types</option>
                  {allTypes.map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Min Score: {minScore}</label>
                <input type="range" min={0} max={100} value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} className="w-full accent-[hsl(var(--primary))]" />
              </div>
            </div>
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <Users className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-semibold mb-1">No Results</h3>
              <p className="text-sm text-muted-foreground">
                {submissions.length === 0
                  ? 'No submissions yet. Users need to submit projects first.'
                  : 'Try adjusting your filters.'}
              </p>
            </div>
          ) : (
            <div className="glass-card overflow-hidden">
              <div className="grid grid-cols-12 gap-3 px-5 py-3 text-xs font-medium text-muted-foreground border-b border-border/50 uppercase tracking-wider">
                <span className="col-span-2">Name</span>
                <span className="col-span-2">Wallet</span>
                <span className="col-span-2">Badge</span>
                <span className="col-span-1 text-center">Score</span>
                <span className="col-span-1">Type</span>
                <span className="col-span-2">Tx Hash</span>
                <span className="col-span-2 text-right">Actions</span>
              </div>
              {filtered.map((s, i) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="grid grid-cols-12 gap-3 px-5 py-3.5 items-center border-b border-border/30 last:border-0 hover:bg-secondary/50 transition-colors"
                >
                  <div className="col-span-2 font-medium text-sm truncate">{s.name}</div>
                  <div className="col-span-2 font-mono text-xs text-muted-foreground">{truncateAddress(s.walletAddress)}</div>
                  <div className="col-span-2">
                    <Badge variant="outline" className={`text-xs ${badgeColors[s.badge.badgeName] || ''}`}>
                      {s.badge.badgeName}
                    </Badge>
                  </div>
                  <div className="col-span-1 text-center">
                    <span className={`font-bold text-sm ${s.evaluation.score >= 80 ? 'text-primary' : s.evaluation.score >= 60 ? 'text-accent' : 'text-muted-foreground'}`}>
                      {s.evaluation.score}
                    </span>
                  </div>
                  <div className="col-span-1 text-xs text-muted-foreground capitalize">{s.projectType}</div>
                  <div className="col-span-2">
                    {s.txHash ? (
                      <a
                        href={getStellarExplorerUrl(s.txHash)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs font-mono text-primary hover:underline"
                      >
                        <Hash className="w-3 h-3" />
                        {s.txHash.slice(0, 8)}...
                      </a>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </div>
                  <div className="col-span-2 text-right">
                    <Button variant="ghost" size="sm" asChild className="text-primary h-7 px-2">
                      <a href={s.githubUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3.5 h-3.5 mr-1" /> View
                      </a>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default RecruiterDashboard;
