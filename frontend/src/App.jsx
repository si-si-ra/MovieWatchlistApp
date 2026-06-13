import { Routes, Route } from 'react-router-dom';
import MovieList from './pages/MovieList';
import AddMovie from './pages/AddMovie';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MovieList />} />
      <Route path="/add" element={<AddMovie />} />
      <Route path="/edit/:id" element={<AddMovie />} />
    </Routes>
  );
}
