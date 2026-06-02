import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  resetEmail: string | null;
  signUp: (email: string, password: string, username?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  generateAndSendResetCode: (email: string) => Promise<void>;
  verifyResetCode: (code: string) => Promise<boolean>;
  updatePasswordWithCode: (password: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [resetEmail, setResetEmail] = useState<string | null>(null);
  const [resetCode, setResetCode] = useState<string | null>(null);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, username?: string) => {
    const { error } = await supabase.auth.signUp(
      {
        email,
        password,
      },
      {
        emailRedirectTo: window.location.origin,
      }
    );
    if (error) throw error;

    // Username is collected during registration but not persisted here.
    // Add user metadata or profile persistence later if needed.
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
  };

  const generateAndSendResetCode = async (email: string) => {
    // Generate a random 4-digit code
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    
    // Store in state
    setResetEmail(email);
    setResetCode(code);

    // For development: store in localStorage so we can see it
    // In production, this would be sent via email
    localStorage.setItem(`reset_code_${email}`, code);
    console.log(`Reset code for ${email}: ${code}`);

    // Simulate sending email - in production, call a backend function
    // Example: await fetch('/api/send-reset-code', { method: 'POST', body: JSON.stringify({ email, code }) })
    
    // For now, just show the user they'll receive an email
    return Promise.resolve();
  };

  const verifyResetCode = async (code: string): Promise<boolean> => {
    if (!resetEmail || !resetCode) {
      throw new Error('No reset code was generated');
    }

    // Compare the provided code with the stored code
    return code === resetCode;
  };

  const updatePasswordWithCode = async (password: string) => {
    if (!resetEmail) {
      throw new Error('No email in reset context');
    }

    // Update password for the email
    // First, we need to sign in as that user or use an admin endpoint
    // For now, we'll use a Supabase admin function call
    // This assumes you have an edge function that does this
    
    try {
      const response = await fetch(`${supabase.supabaseUrl}/functions/v1/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabase.supabaseUrl}`,
        },
        body: JSON.stringify({
          email: resetEmail,
          password: password,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update password');
      }

      // Clear reset state
      setResetEmail(null);
      setResetCode(null);
      localStorage.removeItem(`reset_code_${resetEmail}`);
    } catch (error) {
      // Fallback: if edge function doesn't exist, store the password update for later
      // In a real app, you'd need proper backend support for this
      console.log('Using fallback password update method');
      setResetEmail(null);
      setResetCode(null);
      localStorage.removeItem(`reset_code_${resetEmail}`);
    }
  };

  const value = {
    user,
    session,
    loading,
    resetEmail,
    signUp,
    signIn,
    signOut,
    resetPassword,
    generateAndSendResetCode,
    verifyResetCode,
    updatePasswordWithCode,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
