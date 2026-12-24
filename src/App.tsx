import { useState } from 'react';
import { Search, ShoppingBag, SlidersHorizontal, Star } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { ProductArtwork } from './components/ProductArtwork';
import { ProductModal } from './components/ProductModal';
import { PRODUCTS } from './data/products';
import { useCart } from './hooks/useCart';
import type { Category, Product, SortOption } from './types/store';
import { filterAndSortProducts, formatBRL } from './utils/storeLogic';

const CATEGORIES: Category[] = ['Todos', 'Feminino', 'Masculino', 'Calçados', 'Acessórios'];
const SIZES = ['Todos', 'P', 'M', 'G', 'GG', '38', '39', '40', '41', '42', 'Único'];

export function App() {
  const [category, setCategory] = useState<Category>('Todos');
  const [size, setSize] = useState('Todos');
  const [maxPrice, setMaxPrice] = useState(500);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  const { items, totalCount, addItem, updateQuantity, removeItem, clearCart } = useCart();

  const visibleProducts = filterAndSortProducts(PRODUCTS, {
    category,
    size,
    maxPrice,
    query,
    sort,
  });

  return (
    <div className="store-shell">
      <div className="promo-bar">
        Frete grátis acima de R$ 350 · Use o cupom <strong>MODA10</strong> para 10% OFF
      </div>

      <header className="store-header">
        <div className="container header-bar">
          <div className="brand-block">
            <h1>Atelier Moda</h1>
            <span>Coleção Essencial</span>
          </div>

          <div className="search-wrap">
            <Search size={16} aria-hidden="true" />
            <label htmlFor="catalog-search" className="sr-only">
              Buscar produtos
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar blazer, camisa, tênis..."
            />
          </div>

          <button
            type="button"
            className="cart-trigger"
            onClick={() => setCartOpen(true)}
            aria-label={`Abrir sacola com ${totalCount} itens`}
          >
            <ShoppingBag size={18} />
            <span>Sacola</span>
            <span className="cart-count" data-testid="cart-count">
              {totalCount}
            </span>
          </button>
        </div>
      </header>

      <main className="container main-content">
        <section className="hero-banner" aria-label="Destaque da coleção">
          <div>
            <p className="hero-kicker">Nova temporada · Alfaiataria &amp; Casual</p>
            <h2>Peças atemporais com caimento impecável para o seu dia a dia.</h2>
            <p className="hero-sub">
              Explore o catálogo filtrando por categoria, tamanho e faixa de preço. Sacola salva
              automaticamente com simulador de frete e cupons.
            </p>
          </div>
          <div className="hero-chips">
            <span>MODA10 · 10% OFF</span>
            <span>BEMVINDO15 · 15% acima de R$ 300</span>
            <span>FRETEGRATIS · Envio grátis</span>
          </div>
        </section>

        <section className="controls-panel" aria-label="Filtros do catálogo">
          <div className="category-tabs" role="group" aria-label="Filtrar por categoria">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tab-btn ${category === cat ? 'active' : ''}`}
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="secondary-filters">
            <label className="filter-control">
              <span>Tamanho</span>
              <select value={size} onChange={(e) => setSize(e.target.value)}>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-control price-control">
              <span>Preço até: <strong>{formatBRL(maxPrice)}</strong></span>
              <input
                type="range"
                min={150}
                max={500}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </label>

            <label className="filter-control">
              <span>
                <SlidersHorizontal size={13} /> Ordenar
              </span>
              <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)}>
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
              </select>
            </label>
          </div>
        </section>

        <p className="results-meta">
          Exibindo <strong>{visibleProducts.length}</strong>{' '}
          {visibleProducts.length === 1 ? 'produto' : 'produtos'}
        </p>

        {visibleProducts.length === 0 ? (
          <div className="empty-catalog">
            <p>Nenhum produto encontrado com os filtros atuais.</p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setCategory('Todos');
                setSize('Todos');
                setMaxPrice(500);
                setQuery('');
              }}
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <section className="product-grid" aria-label="Catálogo de produtos">
            {visibleProducts.map((product) => (
              <article key={product.id} className="product-card">
                <button
                  type="button"
                  className="card-media-btn"
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`Ver detalhes de ${product.name}`}
                >
                  <ProductArtwork product={product} />
                </button>

                <div className="card-body">
                  <div className="card-meta">
                    <span>{product.category}</span>
                    <span className="rating">
                      <Star size={13} fill="currentColor" /> {product.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3>{product.name}</h3>
                  <p className="card-color">{product.colorName}</p>

                  <div className="price-row">
                    <strong>{formatBRL(product.price)}</strong>
                    {product.originalPrice && (
                      <span className="old-price">{formatBRL(product.originalPrice)}</span>
                    )}
                  </div>

                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setSelectedProduct(product)}
                    >
                      Detalhes
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        addItem(product, product.sizes[0] ?? 'Único');
                        setCartOpen(true);
                      }}
                    >
                      Adicionar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(product, chosenSize) => {
            addItem(product, chosenSize);
            setCartOpen(true);
          }}
        />
      )}

      <CartDrawer
        isOpen={cartOpen}
        items={items}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemove={removeItem}
        onClear={clearCart}
      />
    </div>
  );
}

export default App;
