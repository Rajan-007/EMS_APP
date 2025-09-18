import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { Building2, User, Mail, Building, Phone, MapPin, Globe, ArrowRight, ArrowLeft, Sparkles, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { Button, Input, Card, Badge } from '../components/ui';

const RegisterPage = () => {
  const { register, handleSubmit, formState: { errors }, watch, trigger } = useForm();
  const { register: registerUser, loading } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const watchedFields = watch();
  const password = watch('password');
  
  React.useEffect(() => {
    setIsVisible(true);
  }, []);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const registrationData = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        organizationName: data.organizationName,
        organizationEmail: data.organizationEmail,
        organizationPhone: data.organizationPhone,
        organizationAddress: data.organizationAddress,
        organizationWebsite: data.organizationWebsite,
        organizationIndustry: data.organizationIndustry
      };

      console.log('Submitting registration data:', registrationData);
      
      const result = await registerUser(registrationData);
      
      if (result.success) {
        setShowSuccess(true);
        toast.success('Account created successfully! Welcome to EMS! 🎉', {
          icon: '🚀',
          style: {
            borderRadius: '12px',
            background: '#10B981',
            color: '#fff',
          },
          duration: 4000,
        });
        
        // Navigate after a short delay to show success animation
        setTimeout(() => {
          navigate('/onboarding');
        }, 1500);
      } else {
        console.error('Registration failed:', result.message);
        toast.error(result.message || 'Registration failed. Please try again.', {
          icon: '⚠️',
          style: {
            borderRadius: '12px',
            background: '#EF4444',
            color: '#fff',
          },
          duration: 5000,
        });
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Network error. Please check your connection and try again.', {
        icon: '🌐',
        style: {
          borderRadius: '12px',
          background: '#EF4444',
          color: '#fff',
        },
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    {
      id: 1,
      title: 'Personal Info',
      icon: <User className="h-5 w-5" />,
      fields: ['firstName', 'lastName', 'email', 'password', 'confirmPassword']
    },
    {
      id: 2,
      title: 'Organization',
      icon: <Building className="h-5 w-5" />,
      fields: ['organizationName', 'organizationEmail', 'organizationPhone', 'organizationAddress', 'organizationWebsite', 'organizationIndustry']
    }
  ];

  const nextStep = async () => {
    const currentStepData = steps.find(s => s.id === currentStep);
    const isValid = await trigger(currentStepData.fields);
    
    if (isValid) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(2);
      
      // Show success feedback
      toast.success('Step completed! Moving to organization details.', {
        icon: '✅',
        style: {
          borderRadius: '12px',
          background: '#10B981',
          color: '#fff',
        },
        duration: 2000,
      });
    } else {
      toast.error('Please fill in all required fields correctly.', {
        icon: '⚠️',
        style: {
          borderRadius: '12px',
          background: '#EF4444',
          color: '#fff',
        },
        duration: 3000,
      });
    }
  };

  const prevStep = () => {
    setCurrentStep(1);
  };

  const getStepProgress = () => {
    const currentStepData = steps.find(s => s.id === currentStep);
    const filledFields = currentStepData.fields.filter(field => watchedFields[field]);
    return (filledFields.length / currentStepData.fields.length) * 100;
  };

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'Manufacturing',
    'Retail', 'Construction', 'Consulting', 'Real Estate', 'Other'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects (safe overlay) */}
      <div className="absolute inset-0 bg-blue-200/20 mix-blend-overlay"></div>
      
      <div className="relative z-10 max-w-lg w-full">
        <div className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <div className="absolute -inset-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-30 animate-pulse"></div>
              <div className="relative bg-white p-4 rounded-2xl shadow-lg">
                <Building2 className="h-8 w-8 text-blue-600 mx-auto" />
              </div>
            </div>
            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              Create Your Organization
            </h2>
            <p className="mt-2 text-gray-600">
              Join thousands of companies using EMS
            </p>
            <div className="mt-4">
              <Badge variant="gradient" className="text-xs">
                ✨ Free 14-day trial • No credit card required
              </Badge>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                    completedSteps.has(step.id) 
                      ? 'bg-green-500 border-green-500 text-white' 
                      : currentStep === step.id
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-gray-300 text-gray-400'
                  }`}>
                    {completedSteps.has(step.id) ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      step.icon
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-3 transition-colors duration-300 ${
                      completedSteps.has(step.id) ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            
            {/* Progress Bar */}
            <div className="mb-2">
              <div className="flex justify-between text-sm font-medium text-gray-600">
                <span>{steps.find(s => s.id === currentStep)?.title}</span>
                <span>{Math.round(getStepProgress())}% Complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${getStepProgress()}%` }}
                />
              </div>
            </div>
          </div>

          {/* Form */}
          <Card variant="glass" padding="lg" className="relative">
            {/* Loading Overlay */}
            {(loading || isSubmitting) && !showSuccess && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600 font-medium">Creating your account...</p>
                  <p className="text-sm text-gray-500 mt-1">This may take a few moments</p>
                </div>
              </div>
            )}

            {/* Success Overlay */}
            {showSuccess && (
              <div className="absolute inset-0 bg-green-50/95 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10 animate-fade-in">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <p className="text-green-700 font-semibold text-lg">Account Created!</p>
                  <p className="text-green-600 text-sm mt-1">Redirecting to onboarding...</p>
                </div>
              </div>
            )}
            
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              {currentStep === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-900">
                      Administrator Information
                    </h3>
                    <p className="text-gray-600 mt-1">
                      Set up your admin account
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      {...register('firstName', { 
                        required: 'First name is required',
                        maxLength: {
                          value: 50,
                          message: 'First name cannot exceed 50 characters'
                        }
                      })}
                      label="First Name"
                      placeholder="John"
                      error={errors.firstName?.message}
                      success={watchedFields.firstName && !errors.firstName ? 'Looks good!' : undefined}
                      required
                    />

                    <Input
                      {...register('lastName', { 
                        required: 'Last name is required',
                        maxLength: {
                          value: 50,
                          message: 'Last name cannot exceed 50 characters'
                        }
                      })}
                      label="Last Name"
                      placeholder="Doe"
                      error={errors.lastName?.message}
                      success={watchedFields.lastName && !errors.lastName ? 'Looks good!' : undefined}
                      required
                    />
                  </div>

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
                    placeholder="admin@company.com"
                    icon={<Mail />}
                    error={errors.email?.message}
                    success={watchedFields.email && !errors.email ? 'Valid email format' : undefined}
                    hint="This will be your login email"
                    required
                  />

                  <Input
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 8,
                        message: 'Password must be at least 8 characters'
                      },
                      pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                        message: 'Password must contain uppercase, lowercase, and number'
                      }
                    })}
                    type="password"
                    label="Password"
                    placeholder="Create a strong password"
                    showPasswordToggle
                    error={errors.password?.message}
                    success={password && password.length >= 8 && /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password) ? 'Strong password!' : undefined}
                    hint="At least 8 characters with uppercase, lowercase, and number"
                    required
                  />

                  <Input
                    {...register('confirmPassword', {
                      required: 'Please confirm your password',
                      validate: value =>
                        value === password || 'Passwords do not match'
                    })}
                    type="password"
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    showPasswordToggle
                    error={errors.confirmPassword?.message}
                    success={watchedFields.confirmPassword && watchedFields.confirmPassword === password ? 'Passwords match!' : undefined}
                    required
                  />

                  <Button
                    type="button"
                    onClick={nextStep}
                    variant="primary"
                    size="lg"
                    className="w-full"
                    icon={<ArrowRight />}
                    iconPosition="right"
                  >
                    Continue to Organization
                  </Button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-900">
                      Organization Details
                    </h3>
                    <p className="text-gray-600 mt-1">
                      Tell us about your company
                    </p>
                  </div>

                  <Input
                    {...register('organizationName', {
                      required: 'Organization name is required',
                      maxLength: {
                        value: 100,
                        message: 'Organization name cannot exceed 100 characters'
                      }
                    })}
                    label="Organization Name"
                    placeholder="Acme Corporation"
                    icon={<Building />}
                    error={errors.organizationName?.message}
                    success={watchedFields.organizationName && !errors.organizationName ? 'Great company name!' : undefined}
                    required
                  />

                  <Input
                    {...register('organizationEmail', {
                      required: 'Organization email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    type="email"
                    label="Organization Email"
                    placeholder="contact@company.com"
                    icon={<Mail />}
                    error={errors.organizationEmail?.message}
                    success={watchedFields.organizationEmail && !errors.organizationEmail ? 'Valid email format' : undefined}
                    hint="Main contact email for your organization"
                    required
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      {...register('organizationPhone', {
                        required: 'Phone number is required',
                        pattern: {
                          value: /^[+]?[1-9]\d{0,15}$/,
                          message: 'Invalid phone number'
                        }
                      })}
                      type="tel"
                      label="Phone Number"
                      placeholder="+1 (555) 123-4567"
                      icon={<Phone />}
                      error={errors.organizationPhone?.message}
                      required
                    />

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">
                        Industry <span className="text-red-500">*</span>
                      </label>
                      <select
                        {...register('organizationIndustry', { required: 'Industry is required' })}
                        className="input"
                      >
                        <option value="">Select industry</option>
                        {industries.map(industry => (
                          <option key={industry} value={industry}>{industry}</option>
                        ))}
                      </select>
                      {errors.organizationIndustry && (
                        <p className="text-sm text-red-600">{errors.organizationIndustry.message}</p>
                      )}
                    </div>
                  </div>

                  <Input
                    {...register('organizationAddress', { required: 'Address is required' })}
                    label="Address"
                    placeholder="123 Main St, City, State 12345"
                    icon={<MapPin />}
                    error={errors.organizationAddress?.message}
                    required
                  />

                  <Input
                    {...register('organizationWebsite')}
                    type="url"
                    label="Website"
                    placeholder="https://www.company.com"
                    icon={<Globe />}
                    error={errors.organizationWebsite?.message}
                    hint="Optional - your company website"
                  />

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      onClick={prevStep}
                      variant="secondary"
                      size="lg"
                      className="flex-1"
                      icon={<ArrowLeft />}
                      iconPosition="left"
                    >
                      Back
                    </Button>
                    
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={loading || isSubmitting}
                      className="flex-1"
                      icon={<Sparkles />}
                      iconPosition="left"
                    >
                      {(loading || isSubmitting) ? 'Creating Account...' : 'Create Organization'}
                    </Button>
                  </div>
                </div>
              )}

              {/* Login Link */}
              <div className="text-center pt-4 border-t border-gray-200">
                <span className="text-gray-600">Already have an account? </span>
                <Link
                  to="/login"
                  className="font-semibold text-blue-600 hover:text-blue-500 transition-colors hover:underline"
                >
                  Sign in here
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
  );
};

export default RegisterPage;