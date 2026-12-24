import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('Atelier Moda App', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders catalog products and filters by category', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: /Atelier Moda/i })).toBeInTheDocument();
    expect(screen.getByText(/Exibindo/i)).toHaveTextContent('Exibindo 8 produtos');

    await user.click(screen.getByRole('button', { name: 'Calçados' }));
    expect(screen.getByText(/Exibindo/i)).toHaveTextContent('Exibindo 2 produtos');
  });

  it('opens product modal, selects a size, and adds item to cart', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Ver detalhes de Blazer Alfaiataria Linho Areia/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^G$/ }));
    await user.click(screen.getByRole('button', { name: /Adicionar à sacola \(G\)/i }));

    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
    expect(screen.getByRole('heading', { name: /Sua Sacola/i })).toBeInTheDocument();
  });

  it('applies coupon, estimates shipping and completes mock checkout', async () => {
    const user = userEvent.setup();
    render(<App />);

    const addButtons = screen.getAllByRole('button', { name: /^Adicionar$/i });
    await user.click(addButtons[0]);

    await user.type(screen.getByLabelText(/Cupom de desconto/i), 'MODA10');
    await user.click(screen.getByRole('button', { name: /Aplicar/i }));
    expect(screen.getByText(/Cupom MODA10 aplicado/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Calcular frete por CEP/i), '01310-100');
    await user.click(screen.getByRole('button', { name: /Calcular/i }));
    expect(screen.getByText(/CEP 01310-100/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Ir para o checkout/i }));
    await user.type(screen.getByLabelText(/Nome completo/i), 'Gustavo Godoy');
    await user.type(screen.getByLabelText(/E-mail para confirmação/i), 'gustavo@exemplo.com');
    await user.click(screen.getByRole('button', { name: /Confirmar pedido/i }));

    expect(screen.getByText(/Obrigado pela compra, Gustavo Godoy!/i)).toBeInTheDocument();
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');
  });
});
