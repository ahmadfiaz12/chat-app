import AppTabs from '@/components/app-tabs';
import { useAuth } from '@/contexts/auth-context';
import { Redirect } from 'expo-router';

export default function TabsLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/welcome" />;
  }

  return <AppTabs />;
}
