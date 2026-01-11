import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Phone, Lock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import { validatePhoneNumber, validatePassword } from '../utils/helpers';

const LoginScreen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhoneNumber(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // TODO: API integration - Login endpoint
      console.log('Login data:', formData);
      
      toast({
        title: 'Login Successful!',
        description: 'Welcome back to Mukshi',
      });
      
      // Navigate to home
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50 flex flex-col">
      {/* Header with Logo */}
      <div className="pt-12 pb-8 px-6 text-center">
        <div className="w-28 h-28 mx-auto bg-emerald-500 rounded-full flex items-center justify-center shadow-lg mb-4">
          {/* Logo Icon */}
          <div className="relative w-20 h-20">
            <div className="absolute top-1 right-2 w-10 h-10 bg-orange-500 rounded-full" />
            <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
              <ellipse cx="30" cy="45" rx="18" ry="15" />
              <ellipse cx="55" cy="50" rx="22" ry="18" />
              <path d="M 20 35 Q 15 20 10 25 Q 5 30 12 32 Z" />
              <path d="M 40 35 Q 45 20 50 25 Q 55 30 48 32 Z" />
              <path d="M 75 50 Q 85 45 90 52 Q 92 58 85 58 Z" />
              <rect x="15" y="58" width="4" height="15" rx="2" />
              <rect x="30" y="58" width="4" height="15" rx="2" />
              <rect x="50" y="65" width="4" height="12" rx="2" />
              <rect x="65" y="65" width="4" height="12" rx="2" />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Welcome Back!</h1>
        <p className="text-gray-600">Login to continue to Mukshi</p>
      </div>

      {/* Login Form */}
      <div className="flex-1 bg-white rounded-t-[2rem] shadow-2xl px-6 py-8">
        <form onSubmit={handleLogin} className="max-w-md mx-auto space-y-6">
          {/* Phone Number */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-gray-700 font-medium">
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                className={`pl-11 h-12 border-2 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.phone ? 'border-red-500' : 'border-gray-200'
                }`}
                maxLength={10}
              />
            </div>
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-700 font-medium">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className={`pl-11 pr-11 h-12 border-2 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 ${
                  errors.password ? 'border-red-500' : 'border-gray-200'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">{errors.password}</p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              className="text-orange-500 hover:text-orange-600 text-sm font-medium"
              onClick={() => toast({ title: 'Coming Soon', description: 'Password reset feature will be available soon' })}
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl text-base shadow-lg shadow-emerald-500/30 transition-all duration-200"
          >
            Login
          </Button>

          {/* Register Link */}
          <div className="text-center pt-4">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => navigate('/register')}
                className="text-orange-500 hover:text-orange-600 font-semibold"
              >
                Register Now
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
