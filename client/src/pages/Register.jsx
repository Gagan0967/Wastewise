import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, MapPin, UserPlus, AlertCircle } from 'lucide-react';

const Register = () => {
  const [role, setRole] = useState('user');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    area: ''
  });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register({ ...formData, role });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full bg-white rounded-3xl p-8 border border-gray-100 shadow-2xl"
      >
        <h2 className="text-3xl font-display font-bold text-gray-900 text-center">Join WasteWise</h2>
        <p className="text-gray-500 text-center mt-2">Start your journey towards a cleaner neighborhood</p>

        <div className="mt-8 flex bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setRole('user')}
            className={`flex-1 py-2 rounded-lg font-medium transition-all ${role === 'user' ? 'bg-white shadow-sm text-brand-600' : 'text-gray-500'}`}
          >
            Resident
          </button>
          <button 
            onClick={() => setRole('collector')}
            className={`flex-1 py-2 rounded-lg font-medium transition-all ${role === 'collector' ? 'bg-white shadow-sm text-brand-600' : 'text-gray-500'}`}
          >
            Collector
          </button>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 ml-1">Full Name</label>
            <div className="mt-1 relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input name="name" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500" placeholder="John Doe" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 ml-1">Email</label>
            <div className="mt-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input name="email" type="email" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500" placeholder="john@example.com" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 ml-1">Phone</label>
            <div className="mt-1 relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input name="phone" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500" placeholder="+1 234 567 890" />
            </div>
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 ml-1">Password</label>
            <div className="mt-1 relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input name="password" type="password" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500" placeholder="••••••••" />
            </div>
          </div>

          {role === 'user' ? (
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 ml-1">Full Address</label>
              <div className="mt-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input name="address" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500" placeholder="123 Street, Apt 4B" />
              </div>
            </div>
          ) : (
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 ml-1">Service Area</label>
              <div className="mt-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input name="area" required onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500" placeholder="Downtown, Riverside, etc." />
              </div>
            </div>
          )}

          <button 
            type="submit"
            className="col-span-2 mt-4 py-4 bg-brand-600 text-white rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-lg shadow-brand-200 flex items-center justify-center gap-2"
          >
            Create Account <UserPlus className="w-5 h-5" />
          </button>
        </form>

        <p className="mt-8 text-center text-gray-600">
          Already have an account? <Link to="/login" className="text-brand-600 font-bold hover:underline">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
