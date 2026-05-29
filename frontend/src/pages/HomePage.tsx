import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/features/auth';
import { Header } from '@/shared/ui/layout';
import {
  BusinessTermsMarquee,
  FeaturesSection,
  HeroSection,
  HomeFooter,
} from './home/HomePageSections';
import './HomePage.css';

export function HomePage() {
  const isLoggedIn = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const navigateToLearningHistory = () => {
    if (isLoggedIn) {
      navigate('/app/history');
      return;
    }

    navigate('/login', { state: { from: { pathname: '/app/history' } } });
  };

  const handleStart = () => {
    navigate(isLoggedIn ? '/app' : '/signup');
  };

  return (
    <div
      className="min-h-screen bg-white dark:bg-slate-900 overflow-x-hidden text-slate-800 dark:text-slate-100"
      style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
    >
      <Header />
      <HeroSection
        isLoggedIn={isLoggedIn}
        onStart={handleStart}
        onScrollToFeatures={scrollToFeatures}
      />
      <BusinessTermsMarquee />
      <FeaturesSection onNavigateToLearningHistory={navigateToLearningHistory} />
      <HomeFooter onScrollToFeatures={scrollToFeatures} />
    </div>
  );
}
