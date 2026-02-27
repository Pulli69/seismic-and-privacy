interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const pages = ['vision', 'infrastructure', 'network', 'builders'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F14]/80 backdrop-blur-sm border-b border-white/5">
      <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Seismic" className="h-8 w-8" />
          <span className="text-xl font-light tracking-wide text-white">SEISMIC</span>
        </div>

        <div className="flex gap-8">
          {pages.map((page) => (
            <button
              key={page}
              onClick={() => onNavigate(page)}
              className={`text-sm uppercase tracking-widest transition-colors ${
                currentPage === page
                  ? 'text-white'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
