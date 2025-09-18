import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  Building2, 
  UserPlus, 
  Settings, 
  BarChart3, 
  Calendar,
  Bell,
  Search,
  LogOut,
  ChevronDown,
  TrendingUp,
  Clock,
  Award,
  Shield,
  Zap,
  ChevronRight,
  MoreVertical,
  Activity,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Users2,
  Briefcase,
  Star,
  Menu,
  X
} from 'lucide-react';
import { Card, Button, Avatar, Badge, LoadingSpinner } from '../components/ui';

const Dashboard = () => {
  const { user, organization, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    departments: 0,
    recentHires: 0,
    avgSalary: 0,
    retention: 0
  });
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    // Simulate fetching dashboard stats with loading
    setTimeout(() => {
      setStats({
        totalEmployees: 247,
        activeEmployees: 241,
        departments: 8,
        recentHires: 12,
        avgSalary: 85000,
        retention: 94.2
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  const quickActions = [
    {
      title: 'Add Employee',
      description: 'Onboard new team members',
      icon: <UserPlus className="h-6 w-6" />,
      link: '/employees/new',
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      count: '+12 this month'
    },
    {
      title: 'View All Employees',
      description: 'Manage your workforce',
      icon: <Users className="h-6 w-6" />,
      link: '/employees',
      gradient: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      count: `${stats.totalEmployees} total`
    },
    {
      title: 'Analytics',
      description: 'View performance insights',
      icon: <BarChart3 className="h-6 w-6" />,
      link: '/analytics',
      gradient: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      count: '94% efficiency'
    },
    {
      title: 'Organization',
      description: 'Update company profile',
      icon: <Building2 className="h-6 w-6" />,
      link: '/organization',
      gradient: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      count: 'Profile 85%'
    }
  ];

  const statsCards = [
    {
      title: 'Total Employees',
      value: stats.totalEmployees,
      change: '+12%',
      changeType: 'increase',
      icon: <Users className="h-6 w-6" />,
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Active Employees',
      value: stats.activeEmployees,
      change: '+2.4%',
      changeType: 'increase',
      icon: <Users2 className="h-6 w-6" />,
      gradient: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Departments',
      value: stats.departments,
      change: '+1',
      changeType: 'increase',
      icon: <Briefcase className="h-6 w-6" />,
      gradient: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Avg. Salary',
      value: `$${(stats.avgSalary / 1000).toFixed(0)}K`,
      change: '+5.2%',
      changeType: 'increase',
      icon: <DollarSign className="h-6 w-6" />,
      gradient: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Retention Rate',
      value: `${stats.retention}%`,
      change: '+1.2%',
      changeType: 'increase',
      icon: <Target className="h-6 w-6" />,
      gradient: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-indigo-50'
    },
    {
      title: 'Recent Hires',
      value: stats.recentHires,
      change: '+3',
      changeType: 'increase',
      icon: <Star className="h-6 w-6" />,
      gradient: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'New employee onboarded',
      details: 'Sarah Johnson joined Engineering as Senior Developer',
      time: '2 hours ago',
      type: 'employee',
      avatar: 'SJ',
      color: 'bg-blue-500'
    },
    {
      id: 2,
      action: 'Performance review completed',
      details: 'Q4 reviews completed for Marketing team',
      time: '5 hours ago',
      type: 'review',
      avatar: 'PR',
      color: 'bg-green-500'
    },
    {
      id: 3,
      action: 'Department restructure',
      details: 'New DevOps team created under Engineering',
      time: '1 day ago',
      type: 'department',
      avatar: 'DE',
      color: 'bg-purple-500'
    },
    {
      id: 4,
      action: 'System update',
      details: 'Security protocols enhanced and updated',
      time: '2 days ago',
      type: 'system',
      avatar: 'SU',
      color: 'bg-orange-500'
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <LoadingSpinner size="xl" text="Loading Dashboard" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Enhanced Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo and Navigation */}
            <div className="flex items-center space-x-8">
              <Link to="/dashboard" className="flex items-center group">
                <div className="relative">
                  <Building2 className="h-8 w-8 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -inset-2 bg-blue-600/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <span className="ml-3 text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EMS</span>
              </Link>
              
              {/* Desktop Navigation */}
              <nav className="hidden lg:flex space-x-2">
                <Link to="/dashboard" className="text-blue-600 font-medium px-3 py-2 rounded-lg bg-blue-50">
                  Dashboard
                </Link>
                <Link to="/employees" className="text-gray-600 hover:text-blue-600 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 transition-all">
                  Employees
                </Link>
                <Link to="/organization" className="text-gray-600 hover:text-blue-600 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 transition-all">
                  Organization
                </Link>
                <Link to="/analytics" className="text-gray-600 hover:text-blue-600 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 transition-all">
                  Analytics
                </Link>
              </nav>
            </div>

            {/* Search and User Menu */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search employees..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Bell className="h-6 w-6" />
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100"
                >
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                    </span>
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-medium text-gray-900">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <div className="text-xs text-gray-500">{organization?.name}</div>
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Settings
                    </Link>
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut className="h-4 w-4 inline mr-2" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {user?.firstName}! 👋
              </h1>
              <p className="text-gray-600 text-lg">
                Here's what's happening with <span className="font-semibold text-blue-600">{organization?.name}</span> today.
              </p>
            </div>
            <div className="hidden md:block">
              <div className="text-right">
                <div className="text-sm text-gray-500">Today</div>
                <div className="text-lg font-semibold text-gray-900">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {statsCards.map((stat, index) => (
            <div
              key={index}
              className={`group relative bg-white/70 backdrop-blur-lg p-6 rounded-2xl border border-gray-200/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-1 cursor-pointer ${
                hoveredCard === index ? 'ring-2 ring-blue-500 shadow-xl' : ''
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex items-center justify-center w-12 h-12 ${stat.bgColor} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <div className={`text-transparent bg-gradient-to-r ${stat.gradient} bg-clip-text`}>
                      {stat.icon}
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {stat.changeType === 'increase' ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {stat.value}
                  </p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Quick Actions</h2>
              <span className="text-sm text-gray-500">Most used features</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  to={action.link}
                  className="group relative bg-white/70 backdrop-blur-lg p-6 rounded-2xl border border-gray-200/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`flex items-center justify-center w-12 h-12 ${action.bgColor} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                        <div className={`${action.textColor}`}>
                          {action.icon}
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                        {action.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {action.description}
                      </p>
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${action.gradient} text-white`}>
                        {action.count}
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl border border-gray-200/50 p-6">
              <div className="space-y-6">
                {recentActivities.map((activity, index) => (
                  <div key={activity.id} className="flex items-start space-x-4 group">
                    <div className={`flex items-center justify-center w-10 h-10 ${activity.color} rounded-xl text-white font-medium text-sm`}>
                      {activity.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {activity.action}
                      </p>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {activity.details}
                      </p>
                      <div className="flex items-center mt-2">
                        <Clock className="h-3 w-3 text-gray-400 mr-1" />
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <Link
                  to="/activity"
                  className="flex items-center justify-center w-full py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                >
                  View all activity
                  <ArrowUpRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
