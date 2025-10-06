import { useState } from "react";
import { HiMenuAlt3 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
import styles from "./Header.module.scss";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    // { name: "Products", href: "#" },
    // { name: "Services", href: "#" },
    // { name: "NRI", href: "#" },
    { name: "Register", href: "#" },
    { name: "Login", href: "#" },
  ];

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          {/* Logo */}
          <div className={styles.logo}>
            <img
              src="https://images.unsplash.com/photo-1633409361618-c73427e4e206?ixlib=rb-4.0.3"
              alt="Jevan Sarthi Logo"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1633409361618-c73427e4e206?ixlib=rb-4.0.3";
                e.target.onerror = null;
              }}
            />
          </div>

          {/* Desktop Nav */}
          <div className={styles.desktopNav}>
            {navigation.map((item) => (
              <a key={item.name} href={item.href} className={styles.navLink}>
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={styles.menuButton}
          >
            {isMenuOpen ? (
              <AiOutlineClose className="h-6 w-6" />
            ) : (
              <HiMenuAlt3 className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className={styles.mobileNav}>
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={styles.mobileNavLink}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;