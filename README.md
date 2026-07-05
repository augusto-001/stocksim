````markdown
# Simulador de Mercado de Ações

Um simulador de mercado de ações desenvolvido para a web com React e Vite. O usuário inicia com um saldo de **US$ 1.000** e pode comprar e vender ações de quatro empresas simuladas, cujos preços variam ao longo do tempo. A aplicação também registra todas as transações e acompanha o lucro/prejuízo (P/L) realizado.

## Funcionalidades

- Compra e venda de ações de quatro empresas simuladas
- Atualização automática dos preços a cada ciclo, com volatilidade aleatória
- Visualização da carteira com quantidade de ações e preço médio ponderado
- Histórico completo de transações com data, horário e percentual de lucro/prejuízo realizado
- Persistência dos dados utilizando `localStorage`
- Botão para redefinir a simulação e restaurar o estado inicial

## Tecnologias Utilizadas

- React
- Vite
- CSS

## Como Executar

```bash
npm install
npm run dev
```

Após iniciar o projeto, abra a URL local exibida no terminal para acessar a aplicação.
````
