import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Phone, Lock, User, Mail, MapPin, Building2, Map } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useToast } from '../hooks/use-toast';
import { validatePhoneNumber, validatePassword } from '../utils/helpers';

const RegisterScreen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    role: 'common'
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleRoleChange = (value) => {
    setFormData(prev => ({ ...prev, role: value }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhoneNumber(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Address fields validation
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }

    if (!formData.pincode) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Please enter a valid 6-digit pincode';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // TODO: API integration - Register endpoint
      console.log('Register data:', formData);
      
      toast({
        title: 'Registration Successful!',
        description: 'Welcome to Mukshi family',
      });
      
      navigate('/home');
    }
  };

  return (
    <div className=\"min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50\">
      <div className=\"px-6 py-8\">
        {/* Header */}
        <div className=\"text-center mb-8\">
          <h1 className=\"text-3xl font-bold text-gray-900 mb-2\">Create Account</h1>
          <p className=\"text-gray-600\">Join Mukshi community today</p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleRegister} className=\"max-w-md mx-auto space-y-5\">
          {/* Name */}
          <div className=\"space-y-2\">
            <Label htmlFor=\"name\" className=\"text-gray-700 font-medium\">
              Full Name
            </Label>
            <div className=\"relative\">
              <User className=\"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400\" />
              <Input
                id=\"name\"
                name=\"name\"
                type=\"text\"
                value={formData.name}
                onChange={handleChange}
                className={`pl-11 h-12 border-2 rounded-xl ${
                  errors.name ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder=\"Enter your full name\"
              />
            </div>
            {errors.name && <p className=\"text-red-500 text-sm\">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div className=\"space-y-2\">
            <Label htmlFor=\"phone\" className=\"text-gray-700 font-medium\">
              Phone Number
            </Label>
            <div className=\"relative\">
              <Phone className=\"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400\" />
              <Input
                id=\"phone\"
                name=\"phone\"
                type=\"tel\"
                value={formData.phone}
                onChange={handleChange}
                className={`pl-11 h-12 border-2 rounded-xl ${
                  errors.phone ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder=\"Enter 10-digit phone number\"
                maxLength=\"10\"
              />
            </div>
            {errors.phone && <p className=\"text-red-500 text-sm\">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div className=\"space-y-2\">
            <Label htmlFor=\"email\" className=\"text-gray-700 font-medium\">
              Email Address
            </Label>
            <div className=\"relative\">
              <Mail className=\"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400\" />
              <Input
                id=\"email\"
                name=\"email\"
                type=\"email\"
                value={formData.email}
                onChange={handleChange}
                className={`pl-11 h-12 border-2 rounded-xl ${
                  errors.email ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder=\"Enter your email\"
              />
            </div>
            {errors.email && <p className=\"text-red-500 text-sm\">{errors.email}</p>}
          </div>

          {/* Address */}
          <div className=\"space-y-2\">
            <Label htmlFor=\"address\" className=\"text-gray-700 font-medium\">
              Address
            </Label>
            <div className=\"relative\">
              <MapPin className=\"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400\" />
              <Input
                id=\"address\"
                name=\"address\"
                type=\"text\"
                value={formData.address}
                onChange={handleChange}
                className={`pl-11 h-12 border-2 rounded-xl ${
                  errors.address ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder=\"Enter your address\"
              />
            </div>
            {errors.address && <p className=\"text-red-500 text-sm\">{errors.address}</p>}
          </div>

          {/* City & State Row */}
          <div className=\"grid grid-cols-2 gap-4\">
            {/* City */}
            <div className=\"space-y-2\">
              <Label htmlFor=\"city\" className=\"text-gray-700 font-medium\">
                City
              </Label>
              <div className=\"relative\">
                <Building2 className=\"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400\" />
                <Input
                  id=\"city\"
                  name=\"city\"
                  type=\"text\"
                  value={formData.city}
                  onChange={handleChange}
                  className={`pl-11 h-12 border-2 rounded-xl ${
                    errors.city ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder=\"City\"
                />
              </div>
              {errors.city && <p className=\"text-red-500 text-sm\">{errors.city}</p>}
            </div>

            {/* State */}
            <div className=\"space-y-2\">
              <Label htmlFor=\"state\" className=\"text-gray-700 font-medium\">
                State
              </Label>
              <div className=\"relative\">
                <Map className=\"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400\" />
                <Input
                  id=\"state\"
                  name=\"state\"
                  type=\"text\"
                  value={formData.state}
                  onChange={handleChange}
                  className={`pl-11 h-12 border-2 rounded-xl ${
                    errors.state ? 'border-red-500' : 'border-gray-200'
                  }`}
                  placeholder=\"State\"
                />
              </div>
              {errors.state && <p className=\"text-red-500 text-sm\">{errors.state}</p>}
            </div>
          </div>

          {/* Pincode */}
          <div className=\"space-y-2\">
            <Label htmlFor=\"pincode\" className=\"text-gray-700 font-medium\">
              Pincode
            </Label>
            <Input
              id=\"pincode\"
              name=\"pincode\"
              type=\"text\"
              value={formData.pincode}
              onChange={handleChange}
              className={`h-12 border-2 rounded-xl ${
                errors.pincode ? 'border-red-500' : 'border-gray-200'
              }`}
              placeholder=\"Enter 6-digit pincode\"
              maxLength=\"6\"
            />
            {errors.pincode && <p className=\"text-red-500 text-sm\">{errors.pincode}</p>}
          </div>

          {/* Role Selection */}
          <div className=\"space-y-2\">
            <Label className=\"text-gray-700 font-medium\">
              Register As
            </Label>
            <Select value={formData.role} onValueChange={handleRoleChange}>
              <SelectTrigger className=\"h-12 border-2 border-gray-200 rounded-xl\">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value=\"common\">Common User</SelectItem>
                <SelectItem value=\"doctor\">Veterinary Doctor</SelectItem>
                <SelectItem value=\"petservice\">Pet Service Provider</SelectItem>
              </SelectContent>
            </Select>
            <p className=\"text-xs text-gray-500 mt-1\">
              {formData.role === 'doctor' && 'You can provide veterinary services and consultation'}
              {formData.role === 'petservice' && 'You can offer pet grooming, boarding, training services'}
              {formData.role === 'common' && 'You can buy, sell, and adopt pets'}
            </p>
          </div>

          {/* Password */}
          <div className=\"space-y-2\">
            <Label htmlFor=\"password\" className=\"text-gray-700 font-medium\">
              Password
            </Label>
            <div className=\"relative\">
              <Lock className=\"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400\" />
              <Input
                id=\"password\"
                name=\"password\"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                className={`pl-11 pr-11 h-12 border-2 rounded-xl ${
                  errors.password ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder=\"Create password\"
              />
              <button
                type=\"button\"
                onClick={() => setShowPassword(!showPassword)}
                className=\"absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600\"
              >
                {showPassword ? <EyeOff className=\"w-5 h-5\" /> : <Eye className=\"w-5 h-5\" />}
              </button>
            </div>
            {errors.password && <p className=\"text-red-500 text-sm\">{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div className=\"space-y-2\">
            <Label htmlFor=\"confirmPassword\" className=\"text-gray-700 font-medium\">
              Confirm Password
            </Label>
            <div className=\"relative\">
              <Lock className=\"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400\" />
              <Input
                id=\"confirmPassword\"
                name=\"confirmPassword\"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`pl-11 pr-11 h-12 border-2 rounded-xl ${
                  errors.confirmPassword ? 'border-red-500' : 'border-gray-200'
                }`}
                placeholder=\"Re-enter password\"
              />
              <button
                type=\"button\"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className=\"absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600\"
              >
                {showConfirmPassword ? <EyeOff className=\"w-5 h-5\" /> : <Eye className=\"w-5 h-5\" />}
              </button>
            </div>
            {errors.confirmPassword && <p className=\"text-red-500 text-sm\">{errors.confirmPassword}</p>}
          </div>

          {/* Register Button */}
          <Button
            type=\"submit\"
            className=\"w-full h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold rounded-xl text-lg shadow-lg mt-6\"
          >
            Create Account
          </Button>

          {/* Login Link */}
          <p className=\"text-center text-gray-600 mt-4\">
            Already have an account?{' '}
            <button
              type=\"button\"
              onClick={() => navigate('/login')}
              className=\"text-emerald-600 font-semibold hover:underline\"
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterScreen;
