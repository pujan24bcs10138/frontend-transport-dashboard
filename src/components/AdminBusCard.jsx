function AdminBusCard({ bus, onEdit, onDelete }) {
  return (
    <div className="bg-[#1B1A25] rounded-xl p-4 sm:p-6 shadow-lg border border-gray-800 hover:border-purple-600 transition-all">
      {/* Header with Route and Payment Badge */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-base sm:text-lg font-bold text-white flex-1">
          {bus.origin} → {bus.destination}
        </h3>
        
        {/* Paid/Free Badge */}
        <div className="ml-2">
          {bus.paid ? (
            <span className="px-3 py-1 bg-purple-600 text-white text-xs font-semibold rounded-md">
              Paid
            </span>
          ) : (
            <span className="px-3 py-1 bg-green-600 text-white text-xs font-semibold rounded-md">
              Free
            </span>
          )}
        </div>
      </div>

      {/* New Badge */}
      {bus.new && (
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
            🆕 New
          </span>
        </div>
      )}

      {/* Departure Time */}
      <div className="text-2xl sm:text-3xl font-mono font-bold text-purple-400 mb-4">
        {bus.departureTime}
      </div>

      {/* Status */}
      <div className="mb-4 pt-3 border-t border-gray-700">
        {bus.status === 'On Time' || !bus.status ? (
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="text-green-400 text-sm font-medium">On Time</span>
          </div>
        ) : (
          <span className="inline-block px-3 py-1.5 bg-orange-500/20 border border-orange-500 text-orange-400 text-sm rounded-lg">
            {bus.status}
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-3 border-t border-gray-700">
        <button
          onClick={() => onEdit(bus)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDelete(bus._id)}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default AdminBusCard;
