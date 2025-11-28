'use client';

import React, { SyntheticEvent, useCallback, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';
import styles from './Header.module.css';
import { UserContext } from '@/app/contexts/UserContext';
import { useRouter } from 'next/navigation';

type SubmenuItem = {
  url: string;
  label: string;
};

type HeaderItem = {
  url: string;
  label: string;
  submenu?: SubmenuItem[];
};

const headerItems: HeaderItem[] = [
  { url: '/home', label: 'Evaluate' },
  { url: '/detections', label: 'Detections' },
];

const Header = () => {
  const router = useRouter();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSubmenu, setCurrentSubmenu] = useState<string | null>(null);
  const { isLoggedIn, logout } = useContext(UserContext);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmenuClick = (label: string) => {
    setCurrentSubmenu(currentSubmenu === label ? null : label);
  };

  const closeSubmenu = () => {
    setCurrentSubmenu(null);
  };

  const logoutUser = useCallback(
    (e: SyntheticEvent) => {
      e.preventDefault();
      logout();
      router.push('/home');
    },
    [logout, router]
  );

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.headerContent}>
          <Link href="/" className={styles.logo}>
            (gpt dev 2)²: FraudDetection
          </Link>
          <div className={styles.navLinks}>
            {headerItems.map(({ url, label, submenu }) => (
              <div key={url} className={styles.navItem}>
                {submenu ? (
                  <div className={styles.dropdown}>
                    <button
                      className={`${styles.navLink} ${styles.dropdownButton}`}
                      onClick={() => handleSubmenuClick(label)}>
                      {label}
                      <ChevronDown className={styles.dropdownIcon} />
                    </button>
                    {currentSubmenu === label && (
                      <div className={styles.dropdownMenu}>
                        {submenu.map(({ url, label }) => (
                          <Link key={url} href={url} className={styles.dropdownItem} onClick={closeSubmenu}>
                            {label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href={url} className={styles.navLink}>
                    {label}
                  </Link>
                )}
              </div>
            ))}
            {isLoggedIn ? (
              <Link href="#" className={styles.navLink} onClick={logoutUser}>
                Logout
              </Link>
            ) : (
              <Link href={'/login'} className={styles.navLink}>
                Login
              </Link>
            )}
          </div>
          <div className={styles.mobileMenuButton}>
            <button type="button" className={styles.menuButton} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span className={styles.srOnly}>Open menu</span>
              {isMenuOpen ? (
                <X className={styles.menuIcon} aria-hidden="true" />
              ) : (
                <Menu className={styles.menuIcon} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={styles.mobileMenu}>
          <div className={styles.mobileMenuContent}>
            {headerItems.map(({ url, label }) => (
              <Link key={url} href={url} className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
