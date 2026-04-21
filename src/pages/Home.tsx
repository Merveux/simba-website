import React, { useMemo } from 'react';
import ProductImage from '../components/ProductImage';
import type { Product } from '../types';
import heroImg from '../assets/hero.png';
import { translations } from '../translations';
import type { Language } from '../translations';
import { useNavigate } from 'react-router-dom';

interface HomeProps {
  language: Language;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  searchTerm: string;
  allProducts: Product[];
  addToCart: (product: Product) => void;
  formatCurrency: (amount: number) => string;
}

const Home: React.FC<HomeProps> = ({
  language,
  selectedCategory,
  setSelectedCategory,
  searchTerm,
  allProducts,
  addToCart,
  formatCurrency,
}) => {
  const navigate = useNavigate();
  const t = (key: keyof typeof translations.en) => translations[language][key];

  const categories = useMemo(() => {
    const cats = allProducts.map((p) => p.category);
    return Array.from(new Set(cats)).sort();
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm, allProducts]);

  return (
    <div className="main-layout">
      <aside className="sidebar">
        <h3>{t('categories')}</h3>
        <ul className="category-list">
          <li
            className={selectedCategory === null ? 'active' : ''}
            onClick={() => setSelectedCategory(null)}
          >
            {t('allProducts')}
          </li>
          {categories.map((cat) => (
            <li
              key={cat}
              className={selectedCategory === cat ? 'active' : ''}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </aside>

      <main className="product-feed">
        <section className="hero-banner">
          <div className="hero-content">
            <h1>{t('welcome')}</h1>
            <p>{t('tagline')}</p>
            <button className="shop-now-btn" onClick={() => setSelectedCategory(null)}>{t('shopNow')}</button>
          </div>
          <div className="hero-image-wrapper">
            <img src={heroImg} alt="Fresh Produce" className="hero-img" />
          </div>
        </section>

        <div className="feed-header">
          <h2>{selectedCategory || t('allProducts')}</h2>
          <p>{filteredProducts.length} {t('itemsFound')}</p>
        </div>
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card" onClick={() => navigate(`/product/${product.id}`)} style={{ cursor: 'pointer' }}>
              <ProductImage product={product} />
              <div className="product-info">
                <h4 className="product-name">{product.name}</h4>
                <p className="product-category">{product.category}</p>
                <div className="product-footer">
                  <span className="product-price">{formatCurrency(product.price)} / {product.unit}</span>
                  <button
                    className="add-to-cart-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    disabled={!product.inStock}
                  >
                    {product.inStock ? t('addToCart') : t('outOfStock')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
