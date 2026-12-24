# Atelier Moda — Loja Virtual em React 19 & TypeScript

Vitrine de e-commerce de moda modernizada (anteriormente `html-fashion-store-template`) para **React 19.3.1**, **TypeScript** e **Vite**, com catálogo filtrável, modal de detalhes, sacola persistida no navegador, cupons de desconto, cálculo de frete por CEP e fluxo simulado de checkout.

![Prévia da Loja Atelier Moda](docs/screenshot.png)

## Funcionalidades

- **Catálogo interativo:** filtros por categoria (`Feminino`, `Masculino`, `Calçados`, `Acessórios`), tamanho, faixa de preço, busca textual e ordenação.
- **Modal de detalhes do produto:** seleção de tamanho, composição, cor, avaliação e adição direta à sacola.
- **Sacola lateral persistida:** salva automaticamente no `localStorage`, com ajuste de quantidades, remoção e barra de progresso para frete grátis acima de R$ 350.
- **Cupons de desconto:** suporte a `MODA10` (10% OFF), `BEMVINDO15` (15% OFF acima de R$ 300) e `FRETEGRATIS`.
- **Simulador de frete por CEP:** estimativa de prazo e valor por região do Brasil.
- **Checkout simulado:** preenchimento de dados, escolha de pagamento (PIX ou Cartão) e geração de código de confirmação do pedido.

## Stack

- React 19.3.1 + TypeScript 5
- Vite 6
- Vitest + Testing Library
- ESLint 9
- Lucide React
- GitHub Actions CI (Node 22)

## Estrutura do projeto

```text
src/
├── components/
│   ├── CartDrawer.tsx       # Sacola lateral, cupons, frete e checkout simulado
│   ├── ProductArtwork.tsx   # Ilustração vetorial e badges dos produtos
│   └── ProductModal.tsx     # Modal de detalhes com escolha de tamanho
├── data/
│   └── products.ts          # Catálogo local de peças e acessórios
├── hooks/
│   └── useCart.ts           # Estado e persistência da sacola em localStorage
├── types/
│   └── store.ts             # Tipagens de produtos, sacola, frete e cupons
├── utils/
│   ├── storeLogic.ts        # Filtros, ordenação, cupons e estimativa de frete
│   └── storeLogic.test.ts
├── App.tsx
├── App.test.tsx
└── main.tsx
```

## Como executar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Executar lint
npm run lint

# Executar testes
npm test

# Gerar build de produção
npm run build
```
