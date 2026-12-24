import { useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, Tag, Trash2, Truck, X } from 'lucide-react';
import type { CartItem } from '../types/store';
import {
  calculateSubtotal,
  estimateShipping,
  evaluateCoupon,
  formatBRL,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/storeLogic';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onRemove: (productId: string, size: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [cepInput, setCepInput] = useState('');
  const [checkedCep, setCheckedCep] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'done'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [orderCode, setOrderCode] = useState('');

  if (!isOpen) return null;

  const subtotal = calculateSubtotal(items);
  const couponResult = evaluateCoupon(appliedCoupon, subtotal);
  const shippingQuote = estimateShipping(checkedCep, subtotal, couponResult.freeShipping);
  const shippingCost = shippingQuote ? shippingQuote.cost : 0;
  const total = Math.max(0, subtotal - couponResult.discountAmount + shippingCost);
  const missingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleApplyCoupon = (event: FormEvent) => {
    event.preventDefault();
    setAppliedCoupon(couponInput);
  };

  const handleEstimateShipping = (event: FormEvent) => {
    event.preventDefault();
    setCheckedCep(cepInput);
  };

  const handleFinishOrder = (event: FormEvent) => {
    event.preventDefault();
    if (customerName.trim().length < 2 || !customerEmail.includes('@')) return;
    const code = `AM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCode(code);
    onClear();
    setCheckoutStep('done');
  };

  const handleClose = () => {
    if (checkoutStep === 'done') {
      setCheckoutStep('cart');
      setCustomerName('');
      setCustomerEmail('');
    }
    onClose();
  };

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" aria-label="Sacola de compras">
      <div className="drawer-panel">
        <div className="drawer-header">
          <h2>
            {checkoutStep === 'cart' && 'Sua Sacola'}
            {checkoutStep === 'checkout' && 'Finalizar Pedido'}
            {checkoutStep === 'done' && 'Pedido Confirmado'}
          </h2>
          <button type="button" className="icon-close" onClick={handleClose} aria-label="Fechar sacola">
            <X size={20} />
          </button>
        </div>

        {checkoutStep === 'done' ? (
          <div className="checkout-done">
            <CheckCircle2 size={44} className="done-icon" />
            <h3>Obrigado pela compra, {customerName}!</h3>
            <p>
              Pedido simulado <strong>{orderCode}</strong> confirmado via{' '}
              <strong>{paymentMethod === 'pix' ? 'PIX' : 'Cartão de Crédito'}</strong>.
            </p>
            <button type="button" className="btn btn-primary" onClick={handleClose}>
              Continuar explorando
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="empty-cart">
            <p>Sua sacola está vazia no momento.</p>
            <button type="button" className="btn btn-primary" onClick={handleClose}>
              Ver catálogo
            </button>
          </div>
        ) : checkoutStep === 'checkout' ? (
          <form className="checkout-form" onSubmit={handleFinishOrder}>
            <div className="form-field">
              <label htmlFor="checkout-name">Nome completo</label>
              <input
                id="checkout-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex.: Gustavo Godoy"
              />
            </div>

            <div className="form-field">
              <label htmlFor="checkout-email">E-mail para confirmação</label>
              <input
                id="checkout-email"
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="voce@exemplo.com"
              />
            </div>

            <fieldset className="payment-fieldset">
              <legend>Forma de pagamento (simulação)</legend>
              <label className="radio-row">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'pix'}
                  onChange={() => setPaymentMethod('pix')}
                />
                <span>PIX (aprovação instantânea)</span>
              </label>
              <label className="radio-row">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                />
                <span>Cartão de crédito em até 6x sem juros</span>
              </label>
            </fieldset>

            <div className="summary-box">
              <div className="summary-row total">
                <span>Total a pagar</span>
                <strong>{formatBRL(total)}</strong>
              </div>
            </div>

            <div className="checkout-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setCheckoutStep('cart')}
              >
                Voltar à sacola
              </button>
              <button type="submit" className="btn btn-primary">
                Confirmar pedido
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="shipping-banner">
              {missingForFreeShipping === 0 || couponResult.freeShipping ? (
                <span>Você ganhou <strong>frete grátis</strong> neste pedido!</span>
              ) : (
                <span>
                  Faltam <strong>{formatBRL(missingForFreeShipping)}</strong> para frete grátis.
                </span>
              )}
            </div>

            <ul className="cart-list">
              {items.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="cart-item">
                  <span
                    className="cart-swatch"
                    style={{ backgroundColor: item.swatchHex }}
                    aria-hidden="true"
                  />
                  <div className="cart-item-info">
                    <strong>{item.name}</strong>
                    <span className="cart-item-meta">
                      Tam. {item.size} · {item.colorName}
                    </span>
                    <span className="cart-item-price">{formatBRL(item.price)}</span>
                  </div>
                  <div className="qty-controls">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.productId, item.size, -1)}
                      aria-label={`Diminuir quantidade de ${item.name}`}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.productId, item.size, 1)}
                      aria-label={`Aumentar quantidade de ${item.name}`}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => onRemove(item.productId, item.size)}
                    aria-label={`Remover ${item.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ul>

            <form className="inline-form" onSubmit={handleApplyCoupon}>
              <label htmlFor="coupon-input" className="sr-only">
                Cupom de desconto
              </label>
              <Tag size={15} aria-hidden="true" />
              <input
                id="coupon-input"
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Cupom (MODA10, FRETEGRATIS)"
              />
              <button type="submit" className="btn btn-ghost btn-sm">
                Aplicar
              </button>
            </form>
            {couponResult.message && (
              <p className={`feedback-msg ${couponResult.valid ? 'ok' : 'err'}`}>
                {couponResult.message}
              </p>
            )}

            <form className="inline-form" onSubmit={handleEstimateShipping}>
              <label htmlFor="cep-input" className="sr-only">
                Calcular frete por CEP
              </label>
              <Truck size={15} aria-hidden="true" />
              <input
                id="cep-input"
                type="text"
                value={cepInput}
                onChange={(e) => setCepInput(e.target.value)}
                placeholder="CEP para frete (ex: 01310-100)"
                maxLength={9}
              />
              <button type="submit" className="btn btn-ghost btn-sm">
                Calcular
              </button>
            </form>
            {checkedCep && !shippingQuote && (
              <p className="feedback-msg err">Informe um CEP válido com 8 dígitos.</p>
            )}
            {shippingQuote && (
              <p className="feedback-msg ok">
                CEP {shippingQuote.cep}: {shippingQuote.label}
              </p>
            )}

            <div className="summary-box">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatBRL(subtotal)}</span>
              </div>
              {couponResult.discountAmount > 0 && (
                <div className="summary-row discount">
                  <span>Desconto ({couponResult.code})</span>
                  <span>-{formatBRL(couponResult.discountAmount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Frete</span>
                <span>
                  {shippingQuote
                    ? shippingCost === 0
                      ? 'Grátis'
                      : formatBRL(shippingCost)
                    : 'A calcular'}
                </span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <strong>{formatBRL(total)}</strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary full-width"
              onClick={() => setCheckoutStep('checkout')}
            >
              Ir para o checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
