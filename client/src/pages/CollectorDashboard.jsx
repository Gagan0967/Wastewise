import { useState, useEffect } from 'react';
import { pickupAPI } from '../services/api';
import { motion } from 'framer-motion';
import { Truck, MapPin, Phone, CheckCircle2, XCircle, Clock, Package } from 'lucide-react';

const CollectorDashboard = () => {
  const [pickups, setPickups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPickups();
  }, []);

  const fetchPickups = async () => {
    try {
      const { data } = await pickupAPI.getCollectorPickups();
      setPickups(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await pickupAPI.updateStatus(id, status);
      fetchPickups();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const pendingPickups = pickups.filter(p => p.status === 'pending');
  const activePickups = pickups.filter(p => p.status === 'accepted' || p.status === 'collected');

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-display font-bold text-gray-900">Collector Dashboard</h1>
          <p className="text-gray-500 mt-2">Manage incoming requests and update pickup status</p>
        </div>
        <div className="bg-brand-50 p-4 rounded-2xl flex items-center gap-4">
          <Truck className="w-8 h-8 text-brand-600" />
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Total Pickups</p>
            <p className="text-xl font-bold text-gray-900">{pickups.length}</p>
          </div>
        </div>
      </div>

      <div className="mt-12 grid lg:grid-cols-2 gap-12">
        {/* Pending Requests */}
        <div>
          <h2 className="text-2xl font-display font-bold text-gray-900 flex items-center gap-2">
            <Clock className="w-6 h-6 text-yellow-500" /> Pending Requests
          </h2>
          <div className="mt-6 space-y-4">
            {pendingPickups.map((pickup) => (
              <motion.div 
                key={pickup._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-bold uppercase">
                      {pickup.wasteType}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-gray-900">{pickup.userId?.name || 'Resident'}</h3>
                  </div>
                  <p className="text-xl font-display font-bold text-brand-600">₹{pickup.price}</p>
                </div>
                
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{pickup.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Phone className="w-4 h-4" />
                    <span>{pickup.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Package className="w-4 h-4" />
                    <span>{pickup.weight} kg estimated</span>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button 
                    onClick={() => handleUpdateStatus(pickup._id, 'accepted')}
                    className="flex-1 py-3 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700 transition-all flex items-center justify-center gap-2"
                  >
                    Accept Request
                  </button>
                  <button className="px-4 py-3 bg-gray-50 text-gray-400 rounded-xl hover:text-red-500 transition-all">
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
            {pendingPickups.length === 0 && (
              <p className="py-12 text-center text-gray-400 italic">No pending requests at the moment.</p>
            )}
          </div>
        </div>

        {/* Active & Completed */}
        <div>
          <h2 className="text-2xl font-display font-bold text-gray-900 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-brand-600" /> Active Jobs
          </h2>
          <div className="mt-6 space-y-4">
            {activePickups.map((pickup) => (
              <motion.div 
                key={pickup._id}
                className="p-6 bg-brand-50/50 rounded-3xl border border-brand-100 shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{pickup.userId?.name}</h3>
                    <p className="text-sm text-gray-500">{new Date(pickup.scheduledDate).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    pickup.status === 'accepted' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {pickup.status}
                  </span>
                </div>

                <div className="mt-6 flex gap-3">
                  {pickup.status === 'accepted' && (
                    <button 
                      onClick={() => handleUpdateStatus(pickup._id, 'collected')}
                      className="w-full py-3 bg-white text-brand-600 border border-brand-200 rounded-xl font-bold text-sm hover:bg-brand-600 hover:text-white transition-all"
                    >
                      Mark as Collected
                    </button>
                  )}
                  {pickup.status === 'collected' && (
                    <button 
                      onClick={() => handleUpdateStatus(pickup._id, 'completed')}
                      className="w-full py-3 bg-brand-600 text-white rounded-xl font-bold text-sm hover:bg-brand-700 transition-all flex items-center justify-center gap-2"
                    >
                      Complete Pickup <CheckCircle2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
            {activePickups.length === 0 && (
              <p className="py-12 text-center text-gray-400 italic">No active jobs. Accept some requests!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectorDashboard;
