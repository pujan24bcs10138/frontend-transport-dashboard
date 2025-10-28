import { useState, useEffect } from 'react';

function Navbar({ showAdminControls = false, onLogout = null, user = null }) {
  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      
      // Format date: "Monday, Oct 27, 2025"
      const dateOptions = { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      };
      setCurrentDate(now.toLocaleDateString('en-US', dateOptions));
      
      // Format time: "1:30 AM"
      const timeOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      };
      setCurrentTime(now.toLocaleTimeString('en-US', timeOptions));
    };
    
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000); // Update every second
    
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="bg-gradient-to-r from-[#1B1A25] to-[#232135] border-b border-gray-800 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="text-3xl sm:text-4xl">🚌</div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                SST Transit
              </h1>
              <p className="text-xs sm:text-sm text-purple-400 font-medium hidden sm:block">
                Real-time Bus Schedules
              </p>
            </div>
          </div>

          {/* Date and Time */}
          <div className="text-right">
            <p className="text-sm sm:text-base font-semibold text-white">
              {currentTime}
            </p>
            <p className="text-xs sm:text-sm text-gray-400">
              {currentDate}
            </p>
          </div>

          {/* Admin Controls (only shown on admin page) */}
          {showAdminControls && user && (
            <div className="flex items-center gap-3">
              <img 
                src={user.picture} 
                alt={user.name}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-purple-500 hidden sm:block"
              />
              <button
                onClick={onLogout}
                className="text-sm text-white bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
