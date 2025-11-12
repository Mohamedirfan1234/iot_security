import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { 
  UserIcon, 
  ArrowRightOnRectangleIcon,
  HomeIcon,
  HeartIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  ChartBarIcon,
  Cog6ToothIcon
} from "@heroicons/react/24/solid";

export default function Navbar({ setToken }) {
  const location = useLocation();
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const navItems = [
    { path: "/home", label: "Home", icon: HomeIcon },
    { path: "/esp32", label: "Live Monitor", icon: CpuChipIcon },
    { path: "/security", label: "Security Info", icon: ShieldCheckIcon },
    { path: "/settings", label: "Settings", icon: Cog6ToothIcon },
  ];

  return (
    <motion.nav 
      className="bg-white shadow-sm border-b border-slate-200"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HomeIcon className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold text-slate-900">Smart Gateway IoT</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <UserIcon className="h-4 w-4" />
              <span>Welcome, User</span>
            </div>
            
            <motion.button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowRightOnRectangleIcon className="h-4 w-4" />
              <span className="font-medium">Logout</span>
            </motion.button>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
              >
                <motion.button
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </motion.button>
              </Link>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
