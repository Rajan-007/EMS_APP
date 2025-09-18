import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { Building2, Mail, Lock, Sparkles, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button, Input, Card } from '../components/ui';

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const { login, loading, error, clearError } = useAuth();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  
  const email = watch('email');
  const password = watch('password');

  useEffect(() => {
    setIsVisible(true);
    clearError();
  }, [clearError]);

  const onSubmit = async (data) => {
    const result = await login(data.email, data.password);
    if (result.success) {
      toast.success('Welcome back! 🎉', {
        icon: '🚀',
        style: {
          borderRadius: '12px',
          background: '#10B981',
          color: '#fff',
        },
      });
      navigate('/dashboard');
    } else {
      toast.error(result.message || 'Login failed', {
        icon: '⚠️',
        style: {
          borderRadius: '12px',
          background: '#EF4444',
          color: '#fff',
        },
      });
    }
  };

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects (safe overlay) */}
      <div className="absolute inset-0 bg-blue-200/20 mix-blend-overlay"></div>
      
      <div className="relative z-10 max-w-md w-full">
        <div className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <div className="absolute -inset-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-30 animate-pulse"></div>
              <div className="relative bg-white p-4 rounded-2xl shadow-lg">
                <Building2 className="h-8 w-8 text-blue-600 mx-auto" />
              </div>
            </div>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              Welcome back
            </h2>
            <p className="mt-2 text-gray-600">
              Sign in to your EMS account
            </p>
          </div>

          {/* Login Form */}
          <Card variant="glass" padding="lg">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              {/* Email Field */}
              <Input
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address'
                  }
                })}
                type="email"
                label="Email Address"
                placeholder="Enter your email"
                icon={<Mail />}
                error={errors.email?.message}
                success={email && !errors.email ? 'Valid email format' : undefined}
                required
              />

              {/* Password Field */}
              <Input
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters'
                  }
                })}
                type="password"
                label="Password"
                placeholder="Enter your password"
                icon={<Lock />}
                showPasswordToggle
                error={errors.password?.message}
                success={password && password.length >= 6 && !errors.password ? 'Strong password' : undefined}
                required
              />

              {/* Forgot Password */}
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                className="w-full"
                icon={loading ? undefined : <Sparkles />}
                iconPosition="left"
              >
                {loading ? 'Signing you in...' : 'Sign In'}
                {!loading && <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />}
              </Button>

              {/* Sign Up Link */}
              <div className="text-center pt-4 border-t border-gray-200">
                <span className="text-gray-600">Don't have an account? </span>
                <Link
                  to="/register"
                  className="font-semibold text-blue-600 hover:text-blue-500 transition-colors hover:underline"
                >
                  Create one for free
                </Link>
              </div>
            </form>
          </Card>

          {/* Back to Home */}
          <div className="text-center mt-6">
            <Link
              to="/"
              className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors"
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default LoginPage;
