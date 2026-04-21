import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductImage from '../components/ProductImage';
import type { Product } from '../types';
import { translations } from '../translations';
import type { Language } from '../translations';

interface ProductDetailProps {
  language: Language;
  allProducts: Product[];
  addToCart: (product: Product) => void;
  formatCurrency: (amount: number) => string;
}

const ProductDetail: React.FC<ProductDetailProps> = ({
  language,
  allProducts,
  addToCart,
  formatCurrency,
}) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const t = (key: keyof typeof translations.en) => translations[language][key];

  const product = useMemo(() => {
    return allProducts.find((p) => p.id === Number(id));
  }, [id, allProducts]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return allProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product, allProducts]);

  if (!product) {
    return (
      <div className="error-page">
        <h2>Product not found</h2>
        <button onClick={() => navigate('/')}>Go Back Home</button>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="detail-container">
        <div className="detail-image-section">
          <ProductImage product={product} />
        </div>
        <div className="detail-info-section">
          <button className="back-link" onClick={() => navigate(-1)}>← Back</button>
          <p className="detail-category">{product.category}</p>
          <h1 className="detail-name">{product.name}</h1>
          <div className="detail-price-box">
            <span className="detail-price">{formatCurrency(product.price)}</span>
            <span className="detail-unit">per {product.unit}</span>
          </div>
          <div className="detail-stock-status">
            {product.inStock ? (
              <span className="in-stock">✓ In Stock</span>
            ) : (
              <span className="out-of-stock">{t('outOfStock')}</span>
            )}
          </div>
          <p className="detail-description">
            Experience the best quality {product.name} from Simba Supermarket. 
            Perfectly sourced to ensure freshness and value for your household.
          </p>
          <button
            className="detail-add-btn"
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
          >
            {product.inStock ? t('addToCart') : t('outOfStock')}
          </button>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="related-section">
          <h3>Related in {product.category}</h3>
          <div className="product-grid">
            {relatedProducts.map((p) => (
              <div key={p.id} className="product-card" onClick={() => navigate(`/product/${p.id}`)}>
                <ProductImage product={p} />
                <div className="product-info">
                  <h4 className="product-name">{p.name}</h4>
                  <div className="product-footer">
                    <span className="product-price">{formatCurrency(p.price)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
