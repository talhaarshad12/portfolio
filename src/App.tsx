import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Archive from './pages/Archive';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/archive" element={<Archive />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
