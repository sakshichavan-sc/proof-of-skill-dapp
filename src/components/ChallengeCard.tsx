import { motion } from 'framer-motion';
import { Clock, Users, Zap, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Challenge } from '@/lib/wallet';
import { useNavigate } from 'react-router-dom';

const difficultyColors = {
  beginner: 'bg-primary/20 text-primary border-primary/30',
  intermediate: 'bg-glow-gold/20 text-glow-gold border-glow-gold/30',
  advanced: 'bg-accent/20 text-accent border-accent/30',
};

interface ChallengeCardProps {
  challenge: Challenge;
  index?: number;
}

const ChallengeCard = ({ challenge, index = 0 }: ChallengeCardProps) => {
  const navigate = useNavigate();
  const daysLeft = Math.max(0, Math.ceil((new Date(challenge.deadline).getTime() - Date.now()) / 86400000));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass-card-hover p-6 flex flex-col"
    >
      <div className="flex items-start justify-between mb-3">
        <Badge variant="outline" className={difficultyColors[challenge.difficulty]}>
          {challenge.difficulty}
        </Badge>
        <span className="text-xs text-muted-foreground font-mono">{challenge.category}</span>
      </div>

      <h3 className="font-semibold text-lg mb-2 leading-tight">{challenge.title}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{challenge.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {challenge.skills.map((skill) => (
          <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
            {skill}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span>{daysLeft}d left</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Users className="w-3.5 h-3.5" />
          <span>{challenge.participants}/{challenge.maxParticipants}</span>
        </div>
        <div className="flex items-center gap-1.5 text-primary">
          <Zap className="w-3.5 h-3.5" />
          <span>{challenge.xpReward} XP</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-glow-gold">
          <Star className="w-4 h-4" />
          <span className="font-semibold text-sm">{challenge.tokenReward} XLM</span>
        </div>
        <Button
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          onClick={() => navigate('/submit', { state: { challengeId: challenge.id } })}
        >
          Start Challenge
        </Button>
      </div>
    </motion.div>
  );
};

export default ChallengeCard;
