import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Briefcase,
  Save,
  Upload,
  Camera,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { FileUpload } from '../components/ui';

const OrganizationProfile = () => {
  const { organization, updateOrganization } = useAuth();
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const [loading, setLoading] = useState(false);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);

  useEffect(() => {
    if (organization) {
      setValue('name', organization.name);
      setValue('email', organization.email);
      setValue('phone', organization.phone || '');
      setValue('address', organization.address || '');
      setValue('website', organization.website || '');
      setValue('industry', organization.industry || '');
      
      if (organization.logo) {
        setLogoPreview(organization.logo);
      }
    }
  }, [organization, setValue]);

  const handleLogoChange = async (base64) => {
    try {
      const response = await api.post('/uploads/logo', { image: base64 });
      if (response.data.success) {
        setLogoPreview(response.data.data.image || base64);
        toast.success('Logo uploaded successfully!');
      } else {
        throw new Error(response.data.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Logo upload error:', error);
      toast.error(error?.response?.data?.message || 'Failed to upload logo');
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await api.put('/organizations/me', data);
      
      if (response.data.success) {
        updateOrganization(response.data.data);
        toast.success('Organization profile updated successfully!');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update organization profile';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center">
            <Building2 className="h-8 w-8 text-primary-600 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Organization Profile</h1>
              <p className="text-gray-600">Manage your organization's information and settings</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Logo Section */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Company Logo</h2>
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Company Logo"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Building2 className="h-12 w-12 text-gray-400" />
                  )}
                </div>
                <div className="absolute -bottom-2 -right-2">
                  <FileUpload
                    accept="image/*"
                    maxSizeMB={2}
                    mode="image"
                    onBase64={handleLogoChange}
                  />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-900">Upload new logo</h3>
                <p className="text-sm text-gray-500">
                  PNG, JPG up to 2MB. Recommended size: 200x200px
                </p>
                {logoFile && (
                  <p className="text-sm text-green-600 mt-1">
                    New logo selected: {logoFile.name}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Organization Information */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Organization Information</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Building2 className="h-4 w-4 inline mr-1" />
                    Organization Name
                  </label>
                  <input
                    {...register('name', {
                      required: 'Organization name is required',
                      maxLength: {
                        value: 100,
                        message: 'Name cannot exceed 100 characters'
                      }
                    })}
                    type="text"
                    className="input"
                    placeholder="Enter organization name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Mail className="h-4 w-4 inline mr-1" />
                    Email Address
                  </label>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    type="email"
                    className="input"
                    placeholder="Enter email address"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="h-4 w-4 inline mr-1" />
                    Phone Number
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="input"
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Globe className="h-4 w-4 inline mr-1" />
                    Website
                  </label>
                  <input
                    {...register('website', {
                      pattern: {
                        value: /^https?:\/\/.+\..+/,
                        message: 'Please enter a valid website URL'
                      }
                    })}
                    type="url"
                    className="input"
                    placeholder="https://www.example.com"
                  />
                  {errors.website && (
                    <p className="mt-1 text-sm text-red-600">{errors.website.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Briefcase className="h-4 w-4 inline mr-1" />
                    Industry
                  </label>
                  <select
                    {...register('industry')}
                    className="input"
                  >
                    <option value="">Select Industry</option>
                    <option value="technology">Technology</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="finance">Finance</option>
                    <option value="education">Education</option>
                    <option value="retail">Retail</option>
                    <option value="manufacturing">Manufacturing</option>
                    <option value="consulting">Consulting</option>
                    <option value="real-estate">Real Estate</option>
                    <option value="hospitality">Hospitality</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="h-4 w-4 inline mr-1" />
                  Address
                </label>
                <textarea
                  {...register('address')}
                  rows="3"
                  className="input resize-none"
                  placeholder="Enter complete address"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-lg flex items-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5 mr-2" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Organization Stats */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Organization Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">24</div>
                <div className="text-sm text-gray-600">Total Employees</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">4</div>
                <div className="text-sm text-gray-600">Departments</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {organization?.createdAt ? 
                    new Date(organization.createdAt).getFullYear() : 
                    new Date().getFullYear()
                  }
                </div>
                <div className="text-sm text-gray-600">Established</div>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Account Status</label>
                <div className="mt-1">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Account Created</label>
                <div className="mt-1 text-sm text-gray-900">
                  {organization?.createdAt ? 
                    new Date(organization.createdAt).toLocaleDateString() : 
                    'N/A'
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizationProfile;
