import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, LogIn, ArrowRight, Eye, EyeOff, Sparkles, CheckCircle, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/api';
import { toast } from '../../hooks/useToast';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const demoUsers = [
  {
    name: 'Muhammad Ali',
    email: 'ali@skillswap.com',
    password: 'Password123!',
    role: 'Teacher: WordPress ↔ Learns: SMM',
    avatar: 'MA',
    color: 'from-primary-600 to-indigo-600',
  },
  {
    name: 'Ahmed Khan',
    email: 'ahmed@skillswap.com',
    password: 'Password123!',
    role: 'Teacher: SMM & Ads ↔ Learns: WordPress',
    avatar: 'AK',
    color: 'from-accent-600 to-purple-600',
  },
  {
    name: 'Sara Ahmed',
    email: 'sara@skillswap.com',
    password: 'Password123!',
    role: 'Teacher: Figma UI/UX ↔ Learns: Premiere Pro',
    avatar: 'SA',
    color: 'from-pink-600 to-rose-600',
  },
  {
    name: 'Usman Malik',
    email: 'usman@skillswap.com',
    password: 'Password123!',
    role: 'Teacher: Python & ML ↔ Learns: Figma',
    avatar: 'UM',
    color: 'from-sky-600 to-teal-600',
  },
  {
    name: 'Administrator',
    email: 'admin@skillswap.com',
    password: 'AdminPass123!',
    role: 'Platform Admin & Moderator',
    avatar: 'AD',
    color: 'from-amber-600 to-orange-600',
  },
];

export const Login: React.FC = () => {
  const { setUser, setAccessToken } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedDemoUser, setSelectedDemoUser] = useState<string | null>('ali@skillswap.com');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'ali@skillswap.com',
      password: 'Password123!',
    },
  });

  const handleSelectDemo = (u: typeof demoUsers[0]) => {
    setSelectedDemoUser(u.email);
    setValue('email', u.email, { shouldValidate: true });
    setValue('password', u.password, { shouldValidate: true });
    toast.info(`Loaded demo credentials for ${u.name}`);
  };

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const res = await authService.login(data);
      setUser(res.data.user);
      setAccessToken(res.data.accessToken);
      toast.success(`Welcome back, ${res.data.user.profile?.fullName || res.data.user.username}!`);
      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Welcome back
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          Sign in to access your reciprocal skill exchange workspace.
        </p>
      </div>

      {/* 1-Click Fast Demo Login Switcher */}
      <div className="space-y-2.5 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-primary-500" />
            <span>1-Click Fast Demo Logins:</span>
          </div>
          <span className="text-[10px] font-semibold text-slate-400">Click to autofill</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {demoUsers.map((u) => {
            const isSelected = selectedDemoUser === u.email;
            return (
              <button
                key={u.email}
                type="button"
                onClick={() => handleSelectDemo(u)}
                className={`p-2 rounded-xl text-left border text-xs flex items-center gap-2.5 transition-all duration-200 ${
                  isSelected
                    ? 'bg-primary-50/80 dark:bg-primary-950/60 border-primary-500 text-primary-900 dark:text-primary-100 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-primary-300'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg bg-gradient-to-tr ${u.color} text-white font-bold text-[10px] flex items-center justify-center shrink-0 shadow-sm`}
                >
                  {u.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold truncate text-[11px] leading-tight">{u.name}</p>
                  <p className="text-[9px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{u.role}</p>
                </div>
                {isSelected && <CheckCircle className="w-3.5 h-3.5 text-primary-500 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
          error={errors.email?.message}
          {...register('email')}
        />

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Password</label>
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-primary-600 dark:text-primary-400 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
              error={errors.password?.message}
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isLoading}
          leftIcon={<LogIn className="w-4 h-4" />}
          rightIcon={<ArrowRight className="w-4 h-4 ml-auto" />}
        >
          Sign In to SkillSwap
        </Button>
      </form>

      <div className="text-center pt-2">
        <p className="text-xs text-slate-500 font-medium">
          Don't have an account yet?{' '}
          <Link to="/register" className="font-bold text-primary-600 dark:text-primary-400 hover:underline">
            Create free account
          </Link>
        </p>
      </div>
    </motion.div>
  );
};
