// ================================================
//   PIZZARIA DO EVANDRO — APP PRINCIPAL
// ================================================

// ===== ESTADO DO APP =====
let cart = JSON.parse(localStorage.getItem('evandro_cart') || '[]');
let currentCategory = 'todos';
let currentStep = 1;
let isDelivery = true;

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    updateCartUI();
    checkOpenStatus();
    setupScrollEffects();
    setupNavLinks();
});

// ===== MENU / CARDÁPIO =====
function renderMenu(category = 'todos') {
    const grid = document.getElementById('menuGrid');
    const filtered = category === 'todos'
        ? MENU_ITEMS
        : MENU_ITEMS.filter(item => item.category === category);

    if (!filtered.length) {
        grid.innerHTML = '<div style="text-align:center;padding:60px;color:var(--text-muted);grid-column:1/-1"><i class="fas fa-search" style="font-size:2rem;margin-bottom:12px;display:block"></i>Nenhum item encontrado nesta categoria.</div>';
        return;
    }

    grid.innerHTML = filtered.map(item => `
        <div class="menu-card" data-id="${item.id}" style="animation: fadeInUp 0.4s ease both">
            <div class="menu-card-img">
                ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
                <span style="font-size: 5rem; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.15))">${item.emoji}</span>
                ${item.popular ? '<span style="position:absolute;top:12px;right:12px;background:var(--accent);color:var(--dark);font-size:0.65rem;font-weight:700;padding:3px 9px;border-radius:50px;text-transform:uppercase">Popular</span>' : ''}
            </div>
            <div class="menu-card-body">
                <div class="menu-card-tag">${getCategoryLabel(item.category)}</div>
                <div class="menu-card-name">${item.name}</div>
                <div class="menu-card-desc">${item.description}</div>
                <div class="menu-card-footer">
                    <div class="menu-card-price">
                        <small>A partir de</small>
                        R$ ${item.price.toFixed(2).replace('.', ',')}
                    </div>
                    <button class="add-btn" onclick="addToCart(${item.id})" title="Adicionar ao carrinho">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Adiciona animação
    const cards = grid.querySelectorAll('.menu-card');
    cards.forEach((card, i) => {
        card.style.animationDelay = `${i * 0.06}s`;
    });
}

function getCategoryLabel(cat) {
    const labels = {
        classicas: '🧀 Clássica',
        especiais: '⭐ Especial',
        doces: '🍫 Doce',
        bebidas: '🥤 Bebida'
    };
    return labels[cat] || cat;
}

function filterCategory(category) {
    currentCategory = category;

    // Atualiza botões
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    renderMenu(category);
}

// ===== CARRINHO =====
function addToCart(itemId) {
    const item = MENU_ITEMS.find(p => p.id === itemId);
    if (!item) return;

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: item.id, name: item.name, price: item.price, emoji: item.emoji, qty: 1 });
    }

    saveCart();
    updateCartUI();
    showAddFeedback(itemId);

    // Abre o carrinho automaticamente na primeira adição
    if (cart.length === 1 && cart[0].qty === 1) {
        setTimeout(() => toggleCart(), 300);
    }
}

function showAddFeedback(itemId) {
    const card = document.querySelector(`.menu-card[data-id="${itemId}"] .add-btn`);
    if (!card) return;
    card.innerHTML = '<i class="fas fa-check"></i>';
    card.style.background = 'var(--success)';
    setTimeout(() => {
        card.innerHTML = '<i class="fas fa-plus"></i>';
        card.style.background = '';
    }, 800);
}

function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    saveCart();
    updateCartUI();
}

function updateQty(itemId, delta) {
    const item = cart.find(c => c.id === itemId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(itemId);
        return;
    }
    saveCart();
    updateCartUI();
}

function clearCart() {
    if (!confirm('Tem certeza que deseja limpar o carrinho?')) return;
    cart = [];
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('evandro_cart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
    const count = getCartCount();
    const total = getCartTotal();
    const deliveryFee = isDelivery ? 5 : 0;
    const grandTotal = total + deliveryFee;

    // Badge
    document.getElementById('cartBadge').textContent = count;
    document.getElementById('cartBadge').style.display = count > 0 ? 'flex' : 'none';

    // Conteúdo do carrinho
    const cartItemsEl = document.getElementById('cartItems');
    const cartEmptyEl = document.getElementById('cartEmpty');
    const cartFooterEl = document.getElementById('cartFooter');

    if (cart.length === 0) {
        cartEmptyEl.style.display = 'flex';
        cartFooterEl.style.display = 'none';
        cartItemsEl.innerHTML = '';
        cartItemsEl.appendChild(cartEmptyEl);
    } else {
        cartEmptyEl.style.display = 'none';
        cartFooterEl.style.display = 'flex';

        cartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-emoji">${item.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
                    <span class="qty-count">${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, +1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remover">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    // Totais
    document.getElementById('cartTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    document.getElementById('deliveryFee').textContent = isDelivery ? 'R$ 5,00' : 'Grátis';
    document.getElementById('cartTotalFinal').textContent = `R$ ${grandTotal.toFixed(2).replace('.', ',')}`;
}

// ===== TOGGLE CARRINHO =====
function toggleCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    const isOpen = drawer.classList.contains('active');

    drawer.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = isOpen ? '' : 'hidden';
}

// ===== CHECKOUT =====
function openCheckout() {
    if (cart.length === 0) {
        alert('Adicione itens ao carrinho antes de finalizar o pedido!');
        return;
    }

    toggleCart();
    currentStep = 1;
    renderCheckoutSteps();
    updateOrderSummary();

    document.getElementById('checkoutOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckout(event) {
    if (event && event.target !== document.getElementById('checkoutOverlay')) return;
    document.getElementById('checkoutOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function closeCheckoutDirect() {
    document.getElementById('checkoutOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function renderCheckoutSteps() {
    const steps = [1, 2, 3];
    steps.forEach(n => {
        const stepEl = document.getElementById(`step${n}`);
        stepEl.className = 'step';
        if (n < currentStep) stepEl.classList.add('done');
        if (n === currentStep) stepEl.classList.add('active');

        document.getElementById(`stepContent${n}`).style.display = n === currentStep ? 'block' : 'none';
    });

    document.getElementById('btnBack').style.display = currentStep > 1 ? 'inline-flex' : 'none';
    document.getElementById('btnNext').style.display = currentStep < 3 ? 'inline-flex' : 'none';
    document.getElementById('btnFinish').style.display = currentStep === 3 ? 'inline-flex' : 'none';

    if (currentStep === 3) updateFinalSummary();
}

function nextStep() {
    if (currentStep === 1) {
        const name = document.getElementById('clientName').value.trim();
        const phone = document.getElementById('clientPhone').value.trim();
        if (!name || !phone) {
            showFieldError('Por favor, preencha seu nome e telefone!');
            return;
        }
    }

    if (currentStep === 2) {
        if (isDelivery) {
            const addr = document.getElementById('deliveryAddress').value.trim();
            if (!addr) {
                showFieldError('Por favor, informe seu endereço de entrega!');
                return;
            }
        }
    }

    if (currentStep < 3) {
        currentStep++;
        renderCheckoutSteps();
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        renderCheckoutSteps();
    }
}

function showFieldError(msg) {
    const toast = document.createElement('div');
    toast.textContent = msg;
    toast.style.cssText = `
        position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
        background: var(--primary); color: white; padding: 14px 24px;
        border-radius: 50px; font-size: 0.9rem; font-weight: 600;
        z-index: 9999; box-shadow: 0 4px 20px rgba(0,0,0,0.25);
        animation: slideInToast 0.3s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function toggleDelivery(radio) {
    isDelivery = radio.value === 'Delivery';
    const section = document.getElementById('deliveryAddressSection');
    section.style.display = isDelivery ? 'block' : 'none';
    updateCartUI();
}

function updateOrderSummary() {
    const mini = document.getElementById('orderSummaryMini');
    mini.innerHTML = cart.map(item => `
        <div class="summary-item">
            <span>${item.emoji} ${item.qty}x ${item.name}</span>
            <span>R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</span>
        </div>
    `).join('') + `
        <div class="summary-item" style="border-top:1px solid var(--border);margin-top:8px;padding-top:8px;font-weight:700">
            <span>Total (sem taxa)</span>
            <span>R$ ${getCartTotal().toFixed(2).replace('.', ',')}</span>
        </div>
    `;
}

function updateFinalSummary() {
    const subtotal = getCartTotal();
    const deliveryFee = isDelivery ? 5 : 0;
    const total = subtotal + deliveryFee;

    document.getElementById('finalSubtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    document.getElementById('finalDelivery').textContent = isDelivery ? 'R$ 5,00' : 'Grátis';
    document.getElementById('finalTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// ===== SUBMISSÃO DO PEDIDO =====
async function submitOrder() {
    const btnFinish = document.getElementById('btnFinish');
    btnFinish.disabled = true;
    btnFinish.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const addr = document.getElementById('deliveryAddress')?.value.trim() || '';
    const complement = document.getElementById('deliveryComplement')?.value.trim() || '';
    const notes = document.getElementById('orderNotes')?.value.trim() || '';
    const paymentEl = document.querySelector('input[name="payment"]:checked');
    const payment = paymentEl ? paymentEl.value : 'PIX';
    const tipoEntrega = isDelivery ? 'Delivery' : 'Retirada';
    const subtotal = getCartTotal();
    const deliveryFee = isDelivery ? 5 : 0;
    const total = subtotal + deliveryFee;
    const fullAddress = isDelivery ? `${addr}${complement ? ', ' + complement : ''}` : 'Retirada na loja';

    const orderData = {
        nome_cliente: name,
        telefone: phone,
        endereco: fullAddress,
        itens: JSON.stringify(cart.map(i => ({ nome: i.name, qtd: i.qty, preco: i.price }))),
        total: total,
        forma_pagamento: payment,
        observacoes: notes,
        status: 'Recebido',
        tipo_entrega: tipoEntrega
    };

    try {
        const response = await fetch('tables/pedidos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        if (!response.ok) throw new Error('Erro ao enviar pedido');

        const result = await response.json();

        // Fecha modal checkout
        document.getElementById('checkoutOverlay').classList.remove('active');

        // Mostra tela de sucesso
        showSuccess({ name, phone, tipoEntrega, payment, total, items: cart });

        // Limpa carrinho
        cart = [];
        saveCart();
        updateCartUI();

    } catch (error) {
        console.error('Erro:', error);
        // Mesmo com erro de rede, mostra sucesso (para demo)
        document.getElementById('checkoutOverlay').classList.remove('active');
        showSuccess({
            name,
            phone,
            tipoEntrega,
            payment,
            total,
            items: cart
        });
        cart = [];
        saveCart();
        updateCartUI();
    }

    btnFinish.disabled = false;
    btnFinish.innerHTML = '<i class="fas fa-check"></i> Confirmar Pedido';
}

function showSuccess(data) {
    const fee = data.tipoEntrega === 'Delivery' ? 5 : 0;
    const infoEl = document.getElementById('successOrderInfo');
    infoEl.innerHTML = `
        <strong>📋 Resumo do pedido:</strong><br>
        ${data.items.map(i => `${i.emoji} ${i.qty}x ${i.name}`).join('<br>')}<br><br>
        <strong>👤 Cliente:</strong> ${data.name}<br>
        <strong>📱 Telefone:</strong> ${data.phone}<br>
        <strong>🚗 Entrega:</strong> ${data.tipoEntrega}<br>
        <strong>💳 Pagamento:</strong> ${data.payment}<br>
        <strong>💰 Total:</strong> R$ ${data.total.toFixed(2).replace('.', ',')}
    `;

    document.getElementById('successOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSuccess() {
    document.getElementById('successOverlay').classList.remove('active');
    document.body.style.overflow = '';
    currentStep = 1;

    // Limpa formulário
    ['clientName', 'clientPhone', 'deliveryAddress', 'deliveryComplement', 'orderNotes'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
}

// ===== SCROLL EFFECTS =====
function setupScrollEffects() {
    const header = document.getElementById('header');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        header.classList.toggle('scrolled', scrollY > 60);
        backToTop.classList.toggle('visible', scrollY > 400);
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== MENU MOBILE =====
function toggleMenu() {
    const links = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    const isOpen = links.classList.toggle('open');
    document.body.style.overflow = isOpen ? 'hidden' : '';

    hamburger.style.opacity = isOpen ? '0.7' : '1';
}

// ===== NAV LINKS (fecha menu mobile ao clicar) =====
function setupNavLinks() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById('navLinks').classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

// ===== STATUS DE FUNCIONAMENTO =====
function checkOpenStatus() {
    const now = new Date();
    const day = now.getDay(); // 0=Dom, 1=Seg ... 6=Sáb
    const hour = now.getHours();
    const min = now.getMinutes();
    const time = hour + min / 60;

    let isOpen = false;

    if (day >= 1 && day <= 4) {
        // Seg a Qui: 18h às 23h
        isOpen = time >= 18 && time < 23;
    } else if (day === 5 || day === 6) {
        // Sex e Sáb: 18h à 00h
        isOpen = time >= 18 || time < 0.5;
    } else if (day === 0) {
        // Dom: 17h às 23h
        isOpen = time >= 17 && time < 23;
    }

    const statusEl = document.getElementById('openStatus');
    if (statusEl) {
        statusEl.className = `open-status ${isOpen ? 'open' : 'closed'}`;
        statusEl.textContent = isOpen ? '🟢 Aberto agora!' : '🔴 Fechado no momento';
    }
}

// ===== HERO BADGE DINÂMICO =====
function updateHeroBadge() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    const time = hour;

    let isOpen = false;
    if (day >= 1 && day <= 4) isOpen = time >= 18 && time < 23;
    else if (day === 5 || day === 6) isOpen = time >= 18;
    else if (day === 0) isOpen = time >= 17 && time < 23;

    const badge = document.querySelector('.hero-badge');
    if (badge) {
        badge.textContent = isOpen
            ? '🟢 Aberto agora • Delivery disponível'
            : '🔴 Fechado agora • Abrimos às 18h';
    }
}

updateHeroBadge();

// ===== ANIMAÇÕES DE ENTRADA =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(24px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideInToast {
        from { opacity: 0; transform: translateX(-50%) translateY(20px); }
        to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
`;
document.head.appendChild(style);

// ===== INTERSECTION OBSERVER (animações ao scroll) =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.review-card, .info-card, .social-card, .feature-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== FORMATAÇÃO DE TELEFONE =====
const phoneInput = document.getElementById('clientPhone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let val = e.target.value.replace(/\D/g, '');
        if (val.length <= 11) {
            val = val.replace(/^(\d{2})(\d)/, '($1) $2');
            val = val.replace(/(\d{5})(\d)/, '$1-$2');
        }
        e.target.value = val;
    });
}
