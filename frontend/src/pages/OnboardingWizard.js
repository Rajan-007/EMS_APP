import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  CheckCircle, 
  Building2, 
  Upload, 
  Users, 
  Settings, 
  ArrowRight, 
  ArrowLeft,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';

const OnboardingWizard = () => {
  const navigate = useNavigate();
  const { user, organization } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [loading, setLoading] = useState(false);

  const steps = [
    {
      id: 1,
      title: 'Welcome',
      icon: <Building2 className="h-6 w-6" />,
      description: 'Get started with your EMS journey'
    },
    {
      id: 2,
      title: 'Organization Profile',
      icon: <Building2 className="h-6 w-6" />,
      description: 'Complete your organization details'
    },
    {
      id: 3,
      title: 'Company Logo',
      icon: <Upload className="h-6 w-6" />,
      description: 'Upload your company logo'
    },
    {
      id: 4,
      title: 'Departments',
      icon: <Users className="h-6 w-6" />,
      description: 'Set up your departments'
    },
    {
      id: 5,
      title: 'System Settings',
      icon: <Settings className="h-6 w-6" />,
      description: 'Configure your preferences'
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const skipOnboarding = () => {
    navigate('/dashboard');
  };

  const completeOnboarding = async () => {
    setLoading(true);
    try {
      // Mark all steps as completed
      setCompletedSteps(new Set([1, 2, 3, 4, 5]));
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Onboarding completed! Welcome to EMS!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const StepIndicator = ({ step, isActive, isCompleted }) => (
    <div className={`flex items-center ${step.id < steps.length ? 'flex-1' : ''}`}>
      <div className="flex flex-col items-center">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isCompleted
              ? 'bg-green-500 text-white'
              : isActive
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-500'
          }`}
        >
          {isCompleted ? (
            <CheckCircle className="h-6 w-6" />
          ) : (
            step.icon
          )}
        </div>
        <div className="mt-2 text-center">
          <div className={`text-sm font-medium ${isActive ? 'text-primary-600' : 'text-gray-500'}`}>
            {step.title}
          </div>
        </div>
      </div>
      {step.id < steps.length && (
        <div className={`flex-1 h-1 mx-4 ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}`} />
      )}
    </div>
  );

  const WelcomeStep = () => (
    <div className="text-center space-y-6">
      <div className="flex justify-center">
        <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
          <Building2 className="h-12 w-12 text-primary-600" />
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome to EMS, {user?.firstName}!
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Congratulations on creating your organization account for <strong>{organization?.name}</strong>. 
          Let's get you set up with a quick onboarding process to make the most of your Employee Management System.
        </p>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">What's Next?</h3>
        <ul className="text-blue-800 space-y-2 text-left max-w-md mx-auto">
          <li>• Complete your organization profile</li>
          <li>• Upload your company logo</li>
          <li>• Set up departments and roles</li>
          <li>• Configure system preferences</li>
          <li>• Start managing your employees</li>
        </ul>
      </div>
    </div>
  );

  const OrganizationProfileStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Complete Organization Profile
        </h2>
        <p className="text-gray-600">
          Add additional details to your organization profile
        </p>
      </div>
      
      <form className="space-y-4 max-w-md mx-auto">
        <div>
          <label className="block text-sm font-medium text-gray-700">Industry</label>
          <select className="input mt-1">
            <option value="">Select Industry</option>
            <option value="technology">Technology</option>
            <option value="healthcare">Healthcare</option>
            <option value="finance">Finance</option>
            <option value="education">Education</option>
            <option value="retail">Retail</option>
            <option value="manufacturing">Manufacturing</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Website</label>
          <input
            type="url"
            className="input mt-1"
            placeholder="https://www.company.com"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Company Size</label>
          <select className="input mt-1">
            <option value="">Select Size</option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201-500">201-500 employees</option>
            <option value="500+">500+ employees</option>
          </select>
        </div>
      </form>
    </div>
  );

  const LogoUploadStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Upload Company Logo
        </h2>
        <p className="text-gray-600">
          Add your company logo to personalize your EMS experience
        </p>
      </div>
      
      <div className="max-w-md mx-auto">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">
            Drag and drop your logo here, or click to browse
          </p>
          <button className="btn btn-secondary btn-md">
            Choose File
          </button>
          <p className="text-sm text-gray-500 mt-2">
            PNG, JPG up to 2MB
          </p>
        </div>
      </div>
    </div>
  );

  const DepartmentsStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Set Up Departments
        </h2>
        <p className="text-gray-600">
          Create departments to organize your employees
        </p>
      </div>
      
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex space-x-2">
          <input
            type="text"
            className="input flex-1"
            placeholder="Department name"
          />
          <button className="btn btn-primary btn-md">Add</button>
        </div>
        
        <div className="space-y-2">
          {['Human Resources', 'Engineering', 'Sales', 'Marketing'].map((dept, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-900">{dept}</span>
              <button className="text-red-600 hover:text-red-800">Remove</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SettingsStep = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          System Preferences
        </h2>
        <p className="text-gray-600">
          Configure your system settings and preferences
        </p>
      </div>
      
      <div className="max-w-md mx-auto space-y-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">Email Notifications</label>
              <p className="text-sm text-gray-500">Receive email updates about employee activities</p>
            </div>
            <input type="checkbox" className="toggle" defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">Auto-generate Employee IDs</label>
              <p className="text-sm text-gray-500">Automatically create unique employee IDs</p>
            </div>
            <input type="checkbox" className="toggle" defaultChecked />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Time Zone</label>
            <select className="input mt-1">
              <option value="UTC">UTC</option>
              <option value="EST">Eastern Time</option>
              <option value="PST">Pacific Time</option>
              <option value="CST">Central Time</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <WelcomeStep />;
      case 2:
        return <OrganizationProfileStep />;
      case 3:
        return <LogoUploadStep />;
      case 4:
        return <DepartmentsStep />;
      case 5:
        return <SettingsStep />;
      default:
        return <WelcomeStep />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Setup Your Organization</h1>
          <p className="mt-2 text-gray-600">Complete these steps to get started with EMS</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-12">
          {steps.map((step) => (
            <StepIndicator
              key={step.id}
              step={step}
              isActive={currentStep === step.id}
              isCompleted={completedSteps.has(step.id)}
            />
          ))}
        </div>

        {/* Step Content */}
        <div className="card p-8 mb-8">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <div>
            {currentStep > 1 && (
              <button
                onClick={prevStep}
                className="btn btn-secondary btn-md flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </button>
            )}
          </div>

          <div className="flex space-x-4">
            <button
              onClick={skipOnboarding}
              className="text-gray-600 hover:text-gray-800"
            >
              Skip for now
            </button>
            
            {currentStep < steps.length ? (
              <button
                onClick={nextStep}
                className="btn btn-primary btn-md flex items-center"
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            ) : (
              <button
                onClick={completeOnboarding}
                disabled={loading}
                className="btn btn-primary btn-md flex items-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin h-4 w-4 mr-2" />
                    Completing...
                  </>
                ) : (
                  <>
                    Complete Setup
                    <CheckCircle className="h-4 w-4 ml-2" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingWizard;
