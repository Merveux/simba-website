import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Language } from '../translations';
import { translations } from '../translations';
import type { Store } from '../types';
import simbaData from '../../simba_products.json';

const store: Store = (simbaData as any).store || { name: 'Simba', tagline: '', location: '', currency: 'RWF' };

interface LayoutProps {
  children: React.ReactNode;
  language: Language;
  setLanguage: (lang: Language) => void;
  cartCount: number;
  cartTotal: string;
  onOpenCart: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const Layout: React.FC<LayoutProps> = ({
  children,
  language,
  setLanguage,
  cartCount,
  cartTotal,
  onOpenCart,
  searchTerm,
  setSearchTerm,
}) => {
  const navigate = useNavigate();
  const t = (key: keyof typeof translations.en) => translations[language][key];

  const languages = [
    { code: 'rw', name: 'Kinyarwanda', flag: 'https://flagcdn.com/w40/rw.png' },
    { code: 'en', name: 'English', flag: 'https://flagcdn.com/w40/gb.png' },
    { code: 'fr', name: 'Français', flag: 'https://flagcdn.com/w40/fr.png' },
    { code: 'sw', name: 'Kiswahili', flag: 'https://flagcdn.com/w40/tz.png' },
  ] as const;

  const currentLang = languages.find(l => l.code === language) || languages[1];

  return (
    <div className="simba-app">
      <div className="top-bar">
        <div className="top-bar-content">
          <span className="top-bar-msg">{t('tagline')}</span>
          <div className="language-dropdown">
            <button className="lang-dropdown-btn">
              <img src={currentLang.flag} alt={currentLang.name} className="flag-icon" />
              {currentLang.name}
              <span className="dropdown-arrow">▼</span>
            </button>
            <div className="lang-options">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={`lang-option ${language === lang.code ? 'active' : ''}`}
                  onClick={() => setLanguage(lang.code)}
                >
                  <img src={lang.flag} alt={lang.name} className="flag-icon" />
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="logo-text" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>{store.name}</h1>
          </div>
          <div className="search-section">
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="cart-section">
            <button className="cart-button" onClick={onOpenCart}>
              <span className="cart-icon">🛒</span>
              <span className="cart-count">{cartCount}</span>
              <span className="cart-price">{cartTotal}</span>
            </button>
          </div>
        </div>
      </header>

      {children}

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h1 className="logo-text" style={{ color: 'white', marginBottom: '1.5rem' }}>{store.name}</h1>
            <p>Rwanda's leading online supermarket, providing fresh groceries and quality household products delivered right to your doorstep in Kigali.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/checkout">Checkout</Link></li>
              <li><a href="#">My Account</a></li>
              <li><a href="#">Order Tracking</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Categories</h4>
            <ul className="footer-links">
              <li><a href="#">Food Products</a></li>
              <li><a href="#">Cosmetics & Care</a></li>
              <li><a href="#">Alcoholic Drinks</a></li>
              <li><a href="#">Kitchenware</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 {store.name}. {t('footerRights')}</p>
          <p>Location: {store.location}</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
