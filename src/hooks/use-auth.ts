'use client';

import { useSession, signIn, signOut } from 'next-auth/react';
import { User } from '@/lib/supabase/types';
import { useEffect, useState } from 'react';

export function useAuth() {
  const { data: session, status } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      if (session?.user?.id) {
        try {
          const response = await fetch('/api/user/me');
          if (response.ok) {
            const data = await response.json();
            setUser(data.user);
          }
        } catch (error) {
          console.error('Error fetching user:', error);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    }

    if (status !== 'loading') {
      fetchUser();
    }
  }, [session, status]);

  const login = () => signIn('github');

  const logout = () => signOut({ callbackUrl: '/' });

  return {
    user,
    session,
    loading: status === 'loading' || loading,
    isAuthenticated: !!session?.user,
    login,
    logout,
  };
}
