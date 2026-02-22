import { create } from 'zustand';
import { supabase } from '../../services/supabase';
import type { Profile, UserRole } from '../../types/domain';

interface AuthState {
  profile: Profile | null;
  loading: boolean;
  setProfile: (profile: Profile | null) => void;
  loadProfile: () => Promise<void>;
  hasRole: (role: UserRole | UserRole[]) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  profile: null,
  loading: true,
  setProfile: (profile) => set({ profile }),
  loadProfile: async () => {
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user.id;

    if (!userId) {
      set({ profile: null, loading: false });
      return;
    }

    const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
    set({ profile: data as Profile, loading: false });
  },
  hasRole: (role) => {
    const profileRole = get().profile?.role;
    if (!profileRole) return false;
    return Array.isArray(role) ? role.includes(profileRole) : profileRole === role;
  }
}));
