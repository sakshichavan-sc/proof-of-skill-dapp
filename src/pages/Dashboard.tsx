import { motion } from 'framer-motion';
import { Trophy, Zap, Flame, Target, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StatsCard from '@/components/StatsCard';
import ChallengeCard from '@/components/ChallengeCard';
import { MOCK_CHALLENGES } from '@/lib/wallet';
import { useNavigate } from 'react-router-dom';
import logo from '@/assets/logo.png';

interface DashboardProps {
  walletAddress: string | null;
}

const Dashboard = ({ walletAddress }: DashboardProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20 pointer-events-none" style={{ background: 'var(--gradient-hero)' }} />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.img
            src={logo}
            alt="Proof of Skill"
            className="w-24 h-24 mx-auto mb-6 rounded-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">Powered by Stellar Blockchain</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Prove. <span className="gradient-text">Skill.</span> Earn.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Complete challenges, submit proof of skill, and earn on-chain rewards verified by AI. Your abilities, permanently recorded on Stellar.
          </p>
          {!walletAddress && (
            <p className="text-sm text-muted-foreground">Connect your Freighter wallet to get started →</p>
          )}
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <StatsCard icon={Trophy} label="Total XP" value="2,450" change="+350 this week" delay={0.1} />
          <StatsCard icon={Target} label="Completed" value="8" change="3 pending" delay={0.2} />
          <StatsCard icon={Flame} label="Streak" value="7 days" change="Best: 12" delay={0.3} />
          <StatsCard icon={Star} label="XLM Earned" value="120" change="+25 today" delay={0.4} />
        </div>

        {/* Active Challenges */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Active Challenges</h2>
          <Button variant="ghost" size="sm" className="text-primary" onClick={() => navigate('/challenges')}>
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MOCK_CHALLENGES.slice(0, 3).map((c, i) => (
            <ChallengeCard key={c.id} challenge={c} index={i} />
          ))}
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 glass-card p-6"
        >
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {[
              { action: 'Completed', challenge: 'Stellar Wallet Dashboard', xp: 250, time: '2h ago' },
              { action: 'Submitted', challenge: 'Token Swap Interface', xp: 0, time: '5h ago' },
              { action: 'Earned Badge', challenge: 'First Blood', xp: 100, time: '1d ago' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${activity.xp > 0 ? 'bg-primary' : 'bg-accent'}`} />
                  <span className="text-sm">
                    <span className="text-muted-foreground">{activity.action}</span>{' '}
                    <span className="font-medium">{activity.challenge}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {activity.xp > 0 && <span className="text-xs text-primary">+{activity.xp} XP</span>}
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
