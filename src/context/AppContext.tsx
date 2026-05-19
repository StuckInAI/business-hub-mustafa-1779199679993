import { createContext } from 'react';
import type { StoreType } from '@/hooks/useStore';

export const AppContext = createContext<StoreType | null>(null);
