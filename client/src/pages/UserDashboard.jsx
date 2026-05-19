import { useState, useEffect } from 'react';
import { pickupAPI } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Package, TrendingUp, History, Plus, X, CheckCircle2, Clock } from 'lucide-react';

const UserDashboard = () => {
  const [pickups, setPickups] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [pricing, setPricing] = useState({ plastic: 10, paper: 5, metal: 20, glass: 2 });
  const [formData, setFormData] = useState({
    wasteType: 'plastic',
    weight: 1,
    scheduledDate: '',
    note: ''
  });

  useEffect(() => {
    fetchPickups();
    fetchPricing();
  }, []);

  const fetchPickups = async () => {
    try {
      const { data } = await pickupAPI.getUserPickups();
      setPickups(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPricing = async () => {
    try {
      const { data } = await pickupAPI.getPricing();
      setPricing(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const price = formData.weight * (pricing[formData.wasteType] || 0);
      // Get current user address and phone from auth context if needed, 
      // but for now let's assume it's passed or handled by backend.
      // Actually we'll just pass dummy for now or update backend to use user profile.
      await pickupAPI.create({ 
        ...formData, 
        price,
        address: 'Default Address', // Backend should ideally handle this
        phone: '1234567890'
      });
      setShowModal(false);
      fetchPickups();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create pickup');
    }
  };

  const totalEarnings = pickups
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-gray-900">Resident Dashboard</h1>
          <p className="text-gray-500 mt-2">Manage your waste pickups and track earnings</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="px-6 py-3 bg-brand-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-brand-700 transition-all shadow-lg shadow-brand-200"
        >
          <Plus className="w-5 h-5" /> Schedule Pickup
        </button>
      </div>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 bg-brand-600 rounded-3xl text-white shadow-xl shadow-brand-100">
          <div className="flex justify-between items-center">
            <TrendingUp className="w-8 h-8 opacity-80" />
            <span className="text-sm font-medium opacity-80">Total Earnings</span>
          </div>
          <p className="text-4xl font-display font-bold mt-4">₹{totalEarnings}</p>
        </div>
        <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center">
            <Package className="w-8 h-8 text-brand-600" />
            <span className="text-sm font-medium text-gray-500">Total Pickups</span>
          </div>
          <p className="text-4xl font-display font-bold mt-4 text-gray-900">{pickups.length}</p>
        </div>
        <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center">
            <Clock className="w-8 h-8 text-yellow-500" />
            <span className="text-sm font-medium text-gray-500">Pending Requests</span>
          </div>
          <p className="text-4xl font-display font-bold mt-4 text-gray-900">
            {pickups.filter(p => p.status === 'pending' || p.status === 'accepted').length}
          </p>
        </div>
      </div>

      {/* Pickup History */}
      <div className="mt-12">
        <h2 className="text-2xl font-display font-bold text-gray-900 flex items-center gap-2">
          <History className="w-6 h-6 text-brand-600" /> Pickup History
        </h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b border-gray-100">
                <th className="pb-4 font-medium">Type</th>
                <th className="pb-4 font-medium">Weight</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Price</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {pickups.map((pickup) => (
                <tr key={pickup._id} className="group hover:bg-gray-50 transition-colors">
                  <td className="py-4 font-medium text-gray-900 capitalize">{pickup.wasteType}</td>
                  <td className="py-4 text-gray-600">{pickup.weight} kg</td>
                  <td className="py-4 text-gray-600">{new Date(pickup.scheduledDate).toLocaleDateString()}</td>
                  <td className="py-4 font-bold text-brand-600">₹{pickup.price}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      pickup.status === 'completed' ? 'bg-green-100 text-green-600' :
                      pickup.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                      pickup.status === 'accepted' ? 'bg-blue-100 text-blue-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {pickup.status}
                    </span>
                  </td>
                </tr>
              ))}
              {pickups.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-gray-400 italic">No pickups found. Schedule your first one!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-display font-bold text-gray-900">Schedule New Pickup</h3>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Waste Type</label>
                  <select 
                    value={formData.wasteType}
                    onChange={(e) => setFormData({...formData, wasteType: e.target.value})}
                    className="mt-2 w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-500"
                  >
                    <option value="plastic">Plastic (₹{pricing.plastic}/kg)</option>
                    <option value="paper">Paper (₹{pricing.paper}/kg)</option>
                    <option value="metal">Metal (₹{pricing.metal}/kg)</option>
                    <option value="glass">Glass (₹{pricing.glass}/kg)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Estimated Weight (kg)</label>
                    <input 
                      type="number" 
                      min="1"
                      value={formData.weight}
                      onChange={(e) => setFormData({...formData, weight: e.target.value})}
                      className="mt-2 w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Schedule Date</label>
                    <input 
                      type="date" 
                      required
                      value={formData.scheduledDate}
                      onChange={(e) => setFormData({...formData, scheduledDate: e.target.value})}
                      className="mt-2 w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-brand-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Estimated Price: <span className="text-brand-600 font-bold">₹{formData.weight * pricing[formData.wasteType]}</span></label>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-brand-600 text-white rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-lg shadow-brand-200"
                >
                  Confirm Pickup
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserDashboard;
