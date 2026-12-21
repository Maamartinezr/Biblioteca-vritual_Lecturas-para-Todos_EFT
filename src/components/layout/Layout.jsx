import { NavLink, Outlet, useLocation } from 'react-router';
import { useEffect, useRef } from 'react';
import Logo from './Logo';
import Icon from '../common/Icon';

export default function Layout() {
  const { pathname } = useLocation();
  const main = useRef(null);
  useEffect(() => {
    main.current?.focus();
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <div className="header-brand">
            <Logo />
            <span className="brand-tagline">Un mundo de historias al alcance de todos.</span>
          </div>
          <nav aria-label="Navegación principal">
            <NavLink to="/" end>
              <Icon name="grid" />
              Inicio
            </NavLink>
            <NavLink to="/catalogo">
              <Icon />
              Catálogo
            </NavLink>
            <NavLink to="/usuarios">
              <Icon name="users" />
              Préstamos
            </NavLink>
            <NavLink to="/nosotros">Nosotros</NavLink>
            <NavLink
              to="/bookclub"
              className={({ isActive }) => `nav-bookclub ${isActive ? 'active' : ''}`}
            >
              <Icon />
              Únete al BookClub
            </NavLink>
          </nav>
        </div>
      </header>
      <main id="contenido" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <Logo />
          <p>Un mundo de historias al alcance de todos.</p>
          <span>
            Biblioteca · Proyecto académico
            <br />
            Información y comunidades de ejemplo
          </span>
        </div>
      </footer>
    </>
  );
}
