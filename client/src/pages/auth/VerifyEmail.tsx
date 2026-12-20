import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { authService } from '../../services/api';

export const VerifyEmail: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    if (token) {
      authService
        .verifyEmail(token)
        .then(() => setStatus('success'))
        .catch(() => setStatus('error'));
    }
  }, [token]);

  return (
    <div className="text-center space-y-6">
      {status === 'loading' && (
        <div className="space-y-3">
          <div className="animate-spin w-8 h-8 rounded-full border-3 border-primary-600 border-t-transparent mx-auto" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">Verifying your email address...</p>
        </div>
      )}

      {status === 'success' && (
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold">Email Verified!</h2>
          <p className="text-xs text-slate-500">Your account is now fully active. You can log in.</p>
          <Link to="/login">
            <Button variant="primary">Proceed to Login</Button>
          </Link>
        </div>
      )}

      {status === 'error' && (
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
            <XCircle className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold">Verification Failed</h2>
          <p className="text-xs text-slate-500">This link may be invalid or expired.</p>
          <Link to="/login">
            <Button variant="secondary">Back to Login</Button>
          </Link>
        </div>
      )}
    </div>
  );
};
