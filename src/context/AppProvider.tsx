import { AppContext } from '@/context/AppContext';
import { useStore } from '@/hooks/useStore';

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const store = useStore();
  return <AppContext.Provider value={store}>{children}</AppContext.Provider>;
}
