import { motion } from 'framer-motion';
import { Trophy, Flame, Medal, Crown } from 'lucide-react';
import { MOCK_LEADERBOARD } from '@/lib/wallet';

const rankIcons = [Crown, Medal, Medal];
const rankColors = ['text-glow-gold', 'text-muted-foreground', 'text-glow-gold/60'];

const Leaderboard = () => (
  <div className="min-h-screen pt-20 pb-12">
    <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />
    <div className="container mx-auto px-4 max-w-3xl relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
        <p className="text-muted-foreground mb-8">Top learners on the Stellar network</p>

        {/* Top 3 */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {MOCK_LEADERBOARD.slice(0, 3).map((user, i) => {
            const Icon = rankIcons[i];
            return (
              <motion.div
                key={user.publicKey}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className={`glass-card p-5 text-center ${i === 0 ? 'glow-border' : ''}`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${rankColors[i]}`} />
                <div className="text-2xl font-bold mb-1">#{i + 1}</div>
                <div className="font-semibold text-sm mb-1 truncate">{user.displayName}</div>
                <div className="text-xl font-bold gradient-text">{user.totalXP.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">XP</div>
                <div className="flex items-center justify-center gap-1 mt-2 text-xs text-primary">
                  <Flame className="w-3 h-3" /> {user.streak} day streak
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Full list */}
        <div className="glass-card overflow-hidden">
          <div className="grid grid-cols-5 gap-4 px-5 py-3 text-xs font-medium text-muted-foreground border-b border-border/50 uppercase tracking-wider">
            <span>Rank</span>
            <span className="col-span-2">Learner</span>
            <span className="text-right">XP</span>
            <span className="text-right">Streak</span>
          </div>
          {MOCK_LEADERBOARD.map((user, i) => (
            <motion.div
              key={user.publicKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="grid grid-cols-5 gap-4 px-5 py-3.5 items-center border-b border-border/30 last:border-0 hover:bg-secondary/50 transition-colors"
            >
              <span className={`font-bold ${i < 3 ? 'text-primary' : 'text-muted-foreground'}`}>#{i + 1}</span>
              <div className="col-span-2">
                <div className="font-medium text-sm">{user.displayName}</div>
                <div className="text-xs text-muted-foreground font-mono">{user.publicKey}</div>
              </div>
              <div className="text-right font-semibold">{user.totalXP.toLocaleString()}</div>
              <div className="text-right flex items-center justify-end gap-1 text-sm">
                <Flame className="w-3.5 h-3.5 text-primary" /> {user.streak}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

export default Leaderboard;
