import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { connectWallet, truncateAddress } from '@/lib/wallet';
import logo from '@/assets/logo.png';

interface NavbarProps {
  walletAddress: string | null;
  onConnect: (address: string) => void;
}

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/challenges', label: 'Challenges' },
  { path: '/submit', label: 'Submit Proof' },
  { path: '/leaderboard', label: 'Leaderboard' },
  { path: '/profile', label: 'Profile' },
  { path: '/recruiter', label: 'Recruiters' },
];

const Navbar = ({ walletAddress, onConnect }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const location = useLocation();

  const handleConnect = async () => {
    setConnecting(true);
    const key = await connectWallet();
    if (key) onConnect(key);
    setConnecting(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50 rounded-none">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Proof of Skill" className="w-9 h-9 rounded-lg" />
          <span className="font-bold text-lg gradient-text hidden sm:block">Proof of Skill</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {walletAddress ? (
            <div className="glass-card px-3 py-1.5 rounded-lg flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary pulse-glow" />
              <span className="text-sm font-mono text-primary">{truncateAddress(walletAddress)}</span>
            </div>
          ) : (
            <Button
              onClick={handleConnect}
              disabled={connecting}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
              size="sm"
            >
              <Wallet className="w-4 h-4 mr-2" />
              {connecting ? 'Connecting...' : 'Connect Wallet'}
            </Button>
          )}
          <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border/50"
          >
            <div className="p-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
