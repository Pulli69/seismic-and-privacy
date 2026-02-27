import { useState } from 'react';
import Navigation from './components/Navigation';
import Vision from './pages/Vision';
import Infrastructure from './pages/Infrastructure';
import Network from './pages/Network';
import Builders from './pages/Builders';

function App() {
  const [currentPage, setCurrentPage] = useState('vision');

  const renderPage = () => {
    switch (currentPage) {
      case 'vision':
        return <Vision onNavigate={setCurrentPage} />;
      case 'infrastructure':
        return <Infrastructure />;
      case 'network':
        return <Network />;
      case 'builders':
        return <Builders />;
      default:
        return <Vision onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] text-white relative">
      <div className="grid-background"></div>
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>{renderPage()}</main>
    </div>
  );
}

export default App;
