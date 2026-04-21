import React, { useState } from 'react';
import type { Product } from '../types';

interface ProductImageProps {
  product: Product;
}

const ProductImage: React.FC<ProductImageProps> = ({ product }) => {
  const [imgSrc, setImgSrc] = useState(product.image);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  const handleError = () => {
    setStatus('error');
    setImgSrc(`https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=FF8C00&color=fff&size=200&bold=true`);
  };

  return (
    <div className={`product-image-container ${status}`}>
      {status === 'loading' && <div className="loading-spinner"></div>}
      <img
        src={imgSrc}
        alt={product.name}
        className={`product-image ${status === 'success' ? 'loaded' : 'fallback'}`}
        onError={handleError}
        onLoad={() => setStatus('success')}
        loading="lazy"
      />
      {status === 'error' && <div className="image-error-tag">Simba Choice</div>}
      {!product.inStock && <div className="out-of-stock-overlay">Out of Stock</div>}
    </div>
  );
};

export default ProductImage;
