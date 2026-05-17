import { useState } from 'react';
import './App.css';
import LandingPage from './Components/LandingPage';
import ProductSelection from './Components/ProductSelection';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  return (
    <>
      {currentPage === 'landing' && (
        <LandingPage onGetStarted={() => setCurrentPage('selection')} />
      )}
      {currentPage === 'selection' && (
        <ProductSelection onBackHome={() => setCurrentPage('landing')} />
      )}
    </>
  );
}

export default App;
