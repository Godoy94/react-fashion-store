import { useState } from 'react';
import { ShoppingBag, Star, X } from 'lucide-react';
import type { Product } from '../types/store';
import { formatBRL } from '../utils/storeLogic';
import { ProductArtwork } from './ProductArtwork';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? 'Único');

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar detalhes">
          <X size={20} />
        </button>

        <div className="modal-grid">
          <ProductArtwork product={product} />

          <div className="modal-info">
            <span className="category-label">{product.category}</span>
            <h2 id="modal-title">{product.name}</h2>

            <div className="rating-row">
              <Star size={15} fill="currentColor" />
              <span>{product.rating.toFixed(1)} · Avaliação dos clientes</span>
            </div>

            <div className="price-row large">
              <strong>{formatBRL(product.price)}</strong>
              {product.originalPrice && (
                <span className="old-price">{formatBRL(product.originalPrice)}</span>
              )}
            </div>

            <p className="modal-desc">{product.description}</p>
            <p className="composition">
              <strong>Composição:</strong> {product.composition} · <strong>Cor:</strong>{' '}
              {product.colorName}
            </p>

            <div className="size-picker">
              <span>Selecione o tamanho</span>
              <div className="size-options">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary full-width"
              onClick={() => {
                onAddToCart(product, selectedSize);
                onClose();
              }}
            >
              <ShoppingBag size={17} />
              <span>Adicionar à sacola ({selectedSize})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
