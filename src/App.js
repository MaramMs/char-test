import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import CharacterDetailPage from './pages/CharacterDetailPage';
import CharactersPage from './pages/CharactersPage';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<CharactersPage />} />
      <Route path="/character/:id" element={<CharacterDetailPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
