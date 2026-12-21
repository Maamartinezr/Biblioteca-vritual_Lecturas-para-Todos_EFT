import { Route, Routes } from 'react-router';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import BookDetail from './pages/BookDetail';
import Users from './pages/Users';
import NotFound from './pages/NotFound';
import About from './pages/About';
import BookClub from './pages/BookClub';
import BookClubJoin from './pages/BookClubJoin';
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalogo" element={<Catalog />} />
        <Route path="libros/:id" element={<BookDetail />} />
        <Route path="usuarios" element={<Users />} />
        <Route path="nosotros" element={<About />} />
        <Route path="bookclub" element={<BookClub />} />
        <Route path="bookclub/inscripcion" element={<BookClubJoin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
