import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Recycle, ArrowRight, ShieldCheck, Banknote, Clock } from 'lucide-react';

const Home = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl font-display font-bold leading-tight text-gray-900">
            Turn Your <span className="text-brand-600">Waste</span> Into <span className="text-brand-600">Wealth</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 leading-relaxed">
            Connect with local scrap dealers instantly. Schedule pickups, track your earnings, and contribute to a cleaner neighborhood—all from your phone.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link 
              to="/register" 
              className="px-8 py-4 bg-brand-600 text-white rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-200 flex items-center gap-2"
            >
              Start Selling <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/login?role=collector" 
              className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-100 rounded-2xl font-bold text-lg hover:border-brand-600 hover:text-brand-600 transition-all"
            >
              I'm a Collector
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="w-full aspect-square bg-gradient-to-br from-brand-100 to-brand-50 rounded-full absolute -z-10 animate-pulse" />
          <img 
            src="/hero.png" 
            alt="Recycling Illustration"
            className="w-full h-auto animate-float"
          />
        </motion.div>
      </div>

      {/* Features */}
      <div className="mt-32 grid md:grid-cols-3 gap-8">
        {[
          {
            icon: Clock,
            title: "Scheduled Pickups",
            desc: "Pick a time that works for you. Our collectors will arrive right at your doorstep."
          },
          {
            icon: Banknote,
            title: "Instant Earnings",
            desc: "Get real-time price estimations and track your total earnings history."
          },
          {
            icon: ShieldCheck,
            title: "Verified Dealers",
            desc: "All collectors are verified and rated by the community for safe transactions."
          }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-100 transition-all group"
          >
            <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all">
              <feature.icon className="w-7 h-7" />
            </div>
            <h3 className="mt-6 text-2xl font-display font-bold text-gray-900">{feature.title}</h3>
            <p className="mt-4 text-gray-600 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;
