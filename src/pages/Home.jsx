import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import TabBar from '../components/TabBar';
import BusCard from '../components/BusCard';
import { useBusSocket } from '../hooks/useBusSocket';

function Home() {
  const [buses, setBuses] = useState([]);
  const [activeTab, setActiveTab] = useState('uniworld1');
  const [loading, setLoading] = useState(true);

  const fetchBuses = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/buses/${activeTab}`
      );
      const data = await response.json();
      setBuses(data);
    } catch (error) {
      console.error('Error fetching buses:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuses();
  }, [activeTab]);

  useBusSocket(fetchBuses);

  return (
    <div className="min-h-screen bg-[#13121C]">
      {/* Navbar without admin controls */}
      <Navbar showAdminControls={false} />
      
      <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {loading ? (
          <div className="text-center text-gray-400 py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
            <p className="mt-4">Loading bus schedules...</p>
          </div>
        ) : buses.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <div className="text-6xl mb-4">🚌</div>
            <p className="text-lg">No buses scheduled for this route today.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {buses.map((bus) => (
              <BusCard key={bus._id} bus={bus} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
