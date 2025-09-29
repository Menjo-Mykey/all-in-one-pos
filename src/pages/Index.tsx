import { BusinessProvider } from '@/contexts/BusinessContext';
import { MainLayout } from '@/components/layout/MainLayout';
import { Dashboard } from './Dashboard';

const Index = () => {
  return (
    <BusinessProvider>
      <MainLayout>
        <Dashboard />
      </MainLayout>
    </BusinessProvider>
  );
};

export default Index;
