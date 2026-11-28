import { Link, NavLink, Outlet } from "react-router-dom";
import { Sparkles } from "lucide-react";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Work" },
  { to: "/contact", label: "Contact" },
];

const SiteLayout = () => (
  <div className="site-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header">
      <Link className="brand-mark" to="/" aria-label="Abhaj Khan home">
        abhaj<span className="brand-period">.</span>
      </Link>

      <nav className="site-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="site-note">
        <Sparkles aria-hidden="true" className="site-note-icon" />
        <span>Kerala, India · chai nearby</span>
      </div>
    </header>

    <main id="main-content" className="site-main">
      <Outlet />
    </main>
  </div>
);

export default SiteLayout;