import type { Product } from '../types/store';

interface ProductArtworkProps {
  product: Product;
}

export function ProductArtwork({ product }: ProductArtworkProps) {
  return (
    <div
      className="artwork-box"
      style={{
        background: `linear-gradient(145deg, ${product.swatchHex}33, ${product.accentHex}22)`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 180 180" className="artwork-svg">
        <circle cx="90" cy="90" r="64" fill={product.swatchHex} opacity="0.28" />
        <rect
          x="52"
          y="42"
          width="76"
          height="96"
          rx="18"
          fill={product.swatchHex}
          stroke={product.accentHex}
          strokeWidth="3"
        />
        <path
          d="M70 58 Q90 78 110 58"
          fill="none"
          stroke={product.accentHex}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="90"
          y1="72"
          x2="90"
          y2="124"
          stroke={product.accentHex}
          strokeWidth="2.5"
          strokeDasharray="4 5"
        />
      </svg>
      {product.badge && <span className="product-badge">{product.badge}</span>}
    </div>
  );
}
