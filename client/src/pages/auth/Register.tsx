import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, User, AtSign, ArrowRight, Eye, EyeOff, Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { authService } from '../../services/api';
import { toast } from '../../hooks/useToast';

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Name must be at least 2 characters'),
    username: z
      .string()
      .min(3, 'Username must be at least 3 characters')
      .regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, and underscores'),
    email: z.string().email('Please enter a valid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Must contain at least 1 uppercase letter')
      .regex(/[0-9]/, 'Must contain at least 1 number'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export const Register: React.FC = () => {
  const { setUser, setAccessToken } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const passwordVal = watch('password') || '';

  const passwordReqs = [
    { label: 'At least 8 characters', met: passwordVal.length >= 8 },
    { label: 'At least 1 uppercase letter', met: /[A-Z]/.test(passwordVal) },
    { label: 'At least 1 number', met: /[0-9]/.test(passwordVal) },
  ];

  const fillQuickDemo = () => {
    const rnd = Math.floor(100 + Math.random() * 900);
    setValue('fullName', 'Zainab Qureshi', { shouldValidate: true });
    setValue('username', `zainab_${rnd}`, { shouldValidate: true });
    setValue('email', `zainab${rnd}@skillswap.com`, { shouldValidate: true });
    setValue('password', 'Password123!', { shouldValidate: true });
    setValue('confirmPassword', 'Password123!', { shouldValidate: true });
    toast.info('Autofilled sample new member profile');
  };

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
      const res = await authService.register({
        fullName: data.fullName,
        username: data.username,
        email: data.email,
        password: data.password,
      });

      setUser(res.data.user);
      setAccessToken(res.data.accessToken);
      toast.success('Account created successfully! Welcome to SkillSwap.');
      navigate('/profile/edit');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create account');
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
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Create account
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Start swapping your skills with mentors worldwide.
          </p>
        </div>

        <button
          type="button"
          onClick={fillQuickDemo}
          className="px-3 py-1.5 rounded-xl bg-primary-50 dark:bg-primary-950/60 border border-primary-100 dark:border-primary-900/60 text-primary-600 dark:text-primary-400 text-xs font-bold flex items-center gap-1.5 hover:bg-primary-100 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Quick Fill</span>
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
        <Input
          label="Full Name"
          placeholder="e.g. Muhammad Ali Raza"
          leftIcon={<User className="w-4 h-4 text-slate-400" />}
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <Input
          label="Username"
          placeholder="e.g. ali_raza"
          leftIcon={<AtSign className="w-4 h-4 text-slate-400" />}
          error={errors.username?.message}
          {...register('username')}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
          error={errors.email?.message}
          {...register('email')}
        />

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Password</label>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Min. 8 characters with 1 capital & number"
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

          {/* Real-time Password Strength Check */}
          {passwordVal && (
            <div className="pt-2 flex flex-wrap gap-2 text-[11px]">
              {passwordReqs.map((req, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-semibold ${
                    req.met
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                  }`}
                >
                  <Check className={`w-3 h-3 ${req.met ? 'text-emerald-500' : 'text-slate-400'}`} />
                  {req.label}
                </span>
              ))}
            </div>
          )}
        </div>

        <Input
          label="Confirm Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Re-enter your password"
          leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isLoading}
          rightIcon={<ArrowRight className="w-4 h-4 ml-auto" />}
        >
          Create Free Account & Set Skills
        </Button>
      </form>

      <p className="text-center text-xs text-slate-500 font-medium">
        Already have an account?{' '}
        <Link to="/login" className="font-bold text-primary-600 dark:text-primary-400 hover:underline">
          Sign in
        </Link>
      </p>
    </motion.div>
  );
};
