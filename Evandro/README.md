# 🍕 Pizzaria do Evandro

Site completo e responsivo para a Pizzaria do Evandro, desenvolvido com HTML5, CSS3 e JavaScript puro.

## ✅ Funcionalidades Implementadas

### 🏠 Página Inicial (Hero)
- Banner com animações e fundo estilizado
- Badge dinâmico de status (aberto/fechado baseado no horário)
- Estatísticas: +5.000 pizzas entregues, 15 anos de tradição, avaliação 4.9 ⭐
- Botões CTA: Ver Cardápio e Pedir no WhatsApp
- Faixa de destaques e promoções

### 🍕 Cardápio
- 17 itens em 4 categorias: Clássicas, Especiais, Doces, Bebidas
- Filtro por categoria com animação
- Cards com emoji, nome, descrição, preço e badge
- Destaque de itens populares
- Botão "Adicionar" com feedback visual (vira ✓ ao clicar)

### 🛒 Carrinho de Compras
- Gaveta lateral deslizante
- Adicionar, remover e alterar quantidades
- Cálculo automático de subtotal, taxa de entrega e total
- Persistência com localStorage (sobrevive ao recarregar)
- Opção de limpar carrinho

### 📋 Fluxo de Pedido (3 etapas)
1. **Dados do cliente**: nome e telefone
2. **Tipo de entrega**: Delivery (+R$5) ou Retirada (grátis) + endereço
3. **Pagamento**: PIX, Cartão de Crédito, Débito ou Dinheiro
- Validação de campos obrigatórios
- Resumo do pedido em cada etapa
- Tela de confirmação animada pós-pedido
- Salvamento automático na tabela `pedidos` via API REST

### 📱 Redes Sociais
- Instagram, Facebook, WhatsApp, TikTok
- Cards com contagem de seguidores
- Botão flutuante de WhatsApp com animação de pulso

### ℹ️ Informações
- Endereço com botão "Abrir no Maps"
- Horários de funcionamento por dia da semana
- Status em tempo real (aberto/fechado)
- Telefones e e-mail

### ⭐ Depoimentos
- 3 avaliações de clientes
- Card destaque em vermelho

### 🎨 Design e UX
- Identidade visual de pizzaria artesanal italiana
- Cores: vermelho, dourado, marrom escuro
- Fontes: Playfair Display + Inter
- 100% responsivo (mobile, tablet, desktop)
- Animações suaves de entrada ao scroll
- Header com efeito de vidro ao rolar

## 📁 Estrutura de Arquivos

```
index.html          — Página principal completa
css/
  style.css         — Estilos principais (1500+ linhas)
js/
  data.js           — Dados do cardápio (17 itens)
  app.js            — Lógica: cardápio, carrinho, pedidos
README.md
```

## 🗄️ Banco de Dados

### Tabela: `pedidos`
| Campo           | Tipo       | Descrição                          |
|-----------------|------------|------------------------------------|
| id              | text       | ID único do pedido (UUID)          |
| nome_cliente    | text       | Nome do cliente                    |
| telefone        | text       | Telefone / WhatsApp                |
| endereco        | text       | Endereço de entrega ou "Retirada"  |
| itens           | rich_text  | JSON com itens, qtd e preço        |
| total           | number     | Valor total do pedido              |
| forma_pagamento | text       | PIX, Crédito, Débito, Dinheiro     |
| observacoes     | rich_text  | Observações adicionais             |
| status          | text       | Recebido / Preparando / Entregue   |
| tipo_entrega    | text       | Delivery ou Retirada               |

**API:** `GET/POST tables/pedidos`

## 🔗 Navegação

| Seção         | Âncora         |
|---------------|----------------|
| Início        | `#inicio`      |
| Cardápio      | `#cardapio`    |
| Sobre         | `#sobre`       |
| Avaliações    | `#depoimentos` |
| Redes Sociais | `#redes`       |
| Contato       | `#contato`     |

## ⏳ Próximas Melhorias Sugeridas

- [ ] Painel administrativo para visualizar e gerenciar pedidos
- [ ] Integração real com WhatsApp Business API
- [ ] Mapa Google Maps embutido
- [ ] Sistema de cupons de desconto
- [ ] Fotos reais das pizzas
- [ ] Notificação de status do pedido em tempo real
- [ ] Cardápio com tamanhos (P / M / G / GG)
- [ ] Borda recheada como opcional

## 📌 Informações de Contato (Editar conforme necessário)

- **WhatsApp:** (11) 99999-9999
- **Endereço:** Rua das Pizzas, 123 – Centro, São Paulo/SP
- **Instagram:** @pizzariadoevandro
- **E-mail:** contato@pizzariadoevandro.com.br
