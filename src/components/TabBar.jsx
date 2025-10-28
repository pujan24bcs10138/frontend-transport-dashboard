function TabBar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'uniworld1', label: 'Uniworld 1' },
    { id: 'uniworld2', label: 'Uniworld 2' },
    { id: 'special', label: 'Special' }
  ];

  return (
    <div className="bg-[#1B1A25] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-2 sm:gap-4 py-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-2 rounded-lg font-medium text-sm sm:text-base whitespace-nowrap transition-all
                ${activeTab === tab.id
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TabBar;
