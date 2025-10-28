import { useState, useEffect } from 'react';

function BusModal({ isOpen, onClose, onSave, bus = null }) {
  const [formData, setFormData] = useState({
    category: 'uniworld1',
    origin: '',
    destination: '',
    departureTime: '',
    status: 'On Time',
    paid: true,
    new: false
  });

  useEffect(() => {
    if (bus) {
      // Edit mode - populate form
      setFormData({
        category: bus.category,
        origin: bus.origin,
        destination: bus.destination,
        departureTime: bus.departureTime,
        status: bus.status || 'On Time',
        paid: bus.paid,
        new: bus.new || false
      });
    } else {
      // Create mode - reset form
      setFormData({
        category: 'uniworld1',
        origin: '',
        destination: '',
        departureTime: '',
        status: 'On Time',
        paid: true,
        new: false
      });
    }
  }, [bus, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData, bus?._id);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#1B1A25] rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-800 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#1B1A25] border-b border-gray-800 p-6">
          <h2 className="text-2xl font-bold text-white">
            {bus ? 'Edit Bus' : 'Create New Bus'}
          </h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-[#13121C] text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500"
              required
            >
              <option value="uniworld1">Uniworld 1</option>
              <option value="uniworld2">Uniworld 2</option>
              <option value="special">Special</option>
            </select>
          </div>

          {/* Origin */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Origin
            </label>
            <input
              type="text"
              value={formData.origin}
              onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
              className="w-full bg-[#13121C] text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500"
              placeholder="e.g., Uniworld 1"
              required
            />
          </div>

          {/* Destination */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Destination
            </label>
            <input
              type="text"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              className="w-full bg-[#13121C] text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500"
              placeholder="e.g., Macro"
              required
            />
          </div>

          {/* Departure Time */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Departure Time
            </label>
            <input
              type="text"
              value={formData.departureTime}
              onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
              className="w-full bg-[#13121C] text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500"
              placeholder="e.g., 11:30 AM"
              required
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Status
            </label>
            <input
              type="text"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full bg-[#13121C] text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500"
              placeholder="e.g., On Time, Delayed by 10 minutes"
            />
          </div>

          {/* Checkboxes */}
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.paid}
                onChange={(e) => setFormData({ ...formData, paid: e.target.checked })}
                className="w-4 h-4 accent-purple-600"
              />
              <span className="text-sm text-gray-300">Paid</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.new}
                onChange={(e) => setFormData({ ...formData, new: e.target.checked })}
                className="w-4 h-4 accent-blue-600"
              />
              <span className="text-sm text-gray-300">New</span>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition"
            >
              {bus ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BusModal;
