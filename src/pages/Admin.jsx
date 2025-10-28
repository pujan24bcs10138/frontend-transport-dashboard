import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import TabBar from '../components/TabBar';
import AdminBusCard from '../components/AdminBusCard';
import BusModal from '../components/BusModal';
import { useBusSocket } from '../hooks/useBusSocket';

function Admin() {
  const { user, logout, token } = useAuth();
  const [buses, setBuses] = useState([]);
  const [activeTab, setActiveTab] = useState('uniworld1');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBus, setEditingBus] = useState(null);

  // Fetch buses from API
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

  // Initial fetch and refetch on tab change
  useEffect(() => {
    fetchBuses();
  }, [activeTab]);

  // Listen for socket refresh events
  useBusSocket(fetchBuses);

  // Handle create new bus
  const handleCreate = () => {
    setEditingBus(null);
    setIsModalOpen(true);
  };

  // Handle edit bus
  const handleEdit = (bus) => {
    setEditingBus(bus);
    setIsModalOpen(true);
  };

  // Handle save (create or update)
  const handleSave = async (formData, busId = null) => {
    try {
      const url = busId
        ? `${import.meta.env.VITE_API_URL}/api/admin/buses/${busId}`
        : `${import.meta.env.VITE_API_URL}/api/admin/buses`;
      
      const method = busId ? 'PATCH' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsModalOpen(false);
        fetchBuses(); // Refresh list
        alert(busId ? 'Bus updated successfully!' : 'Bus created successfully!');
      } else {
        const error = await response.json();
        alert(`Error: ${error.message}`);
      }
    } catch (error) {
      console.error('Error saving bus:', error);
      alert('Failed to save bus. Please try again.');
    }
  };

  // Handle delete bus
  const handleDelete = async (busId) => {
    if (!confirm('Are you sure you want to delete this bus?')) {
      return;
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/buses/${busId}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (response.ok) {
        fetchBuses(); // Refresh list
        alert('Bus deleted successfully!');
      } else {
        const error = await response.json();
        alert(`Error: ${error.message}`);
      }
    } catch (error) {
      console.error('Error deleting bus:', error);
      alert('Failed to delete bus. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#13121C]">
      <Navbar showAdminControls={true} onLogout={logout} user={user} />
      
      <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Admin Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Admin Panel
          </h1>
          <p className="text-gray-400">
            Manage bus schedules for {activeTab === 'uniworld1' ? 'Uniworld 1' : activeTab === 'uniworld2' ? 'Uniworld 2' : 'Special'} routes
          </p>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
            <p className="mt-4">Loading bus schedules...</p>
          </div>
        ) : buses.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <div className="text-6xl mb-4">🚌</div>
            <p className="text-lg mb-4">No buses for this route yet.</p>
            <button
              onClick={handleCreate}
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg transition"
            >
              Create First Bus
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {buses.map((bus) => (
              <AdminBusCard
                key={bus._id}
                bus={bus}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {/* Floating Add Button */}
      <button
        onClick={handleCreate}
        className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl flex items-center justify-center text-2xl sm:text-3xl transition-all hover:scale-110 z-40"
        title="Add new bus"
      >
        +
      </button>

      {/* Modal */}
      <BusModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        bus={editingBus}
      />
    </div>
  );
}

export default Admin;
