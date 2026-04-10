import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Vagas from './pages/Vagas';
import Candidatos from './pages/Candidatos';
import Triagem from './pages/Triagem';
import Painel from './pages/Painel';

function App() {
  return (
    <AppProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vagas" element={<Vagas />} />
        <Route path="/candidatos" element={<Candidatos />} />
        <Route path="/triagem" element={<Triagem />} />
        <Route path="/painel" element={<Painel />} />
      </Routes>
    </AppProvider>
  );
}

export default App;
