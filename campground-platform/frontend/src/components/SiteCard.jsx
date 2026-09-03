function SiteCard({ site, onSelect }) {
  const isAvailable = site.status === 'available';
  
  return (
    <div 
      onClick={() => isAvailable && onSelect(site)}
      className={`relative rounded-xl p-4 text-center transition-all duration-300 cursor-pointer ${
        isAvailable 
          ? 'bg-green-50 border-2 border-green-400 hover:shadow-lg hover:scale-105' 
          : 'bg-red-50 border-2 border-red-400 opacity-60 cursor-not-allowed'
      }`}
    >
      <div className="text-2xl font-bold text-gray-800">{site.name}</div>
      
      <div className="mt-2">
        {isAvailable ? (
          <span className="inline-block px-3 py-1 bg-green-500 text-white text-xs rounded-full">
            ✅ Available
          </span>
        ) : (
          <span className="inline-block px-3 py-1 bg-red-500 text-white text-xs rounded-full">
            ❌ Booked
          </span>
        )}
      </div>
      
      <div className="mt-3 text-sm text-gray-600">
        <div>📐 {site.size}</div>
        <div>🏕️ {site.type}</div>
        <div className="font-semibold text-primary">${site.price}/night</div>
      </div>
      
      {isAvailable && (
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onSelect(site);
          }}
          className="mt-3 w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition text-sm"
        >
          Book Now
        </button>
      )}
    </div>
  );
}

export default SiteCard;