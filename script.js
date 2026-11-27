// Cardápio completo: Churrasco, Picadão, Buffet e Sobremesas
const menuItems = [
    {
        id: 1,
        category: 'churrasco',
        name: 'Picanha & Costela na Brasa',
        tag: 'Churrasco',
        price: 'R$ 129,90',
        info: 'Serve até 3 pessoas',
        extra: 'Acompanha farofa, vinagrete e pão de alho',
        image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Cortes assados na brasa com tempero da casa, suculentos e servidos na tábua quente.',
        fullDesc: 'Seleção especial de picanha fatiada e costela assada lentamente sobre a brasa. Acompanha farofa temperada, vinagrete fresco e pão de alho crocante.'
    },
    {
        id: 2,
        category: 'picadao',
        name: 'Picadão Completo Endres',
        tag: 'Picadão',
        price: 'R$ 114,90',
        info: 'Serve até 4 pessoas',
        extra: 'Carnes, batata, mandioca e molhos',
        image: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Tábua farta com tiras de carne, frango, calabresa, batata frita, mandioca e molhos especiais.',
        fullDesc: 'O clássico picadão do Endres para compartilhar com a turma: picanha em tiras, peito de frango grelhado, linguiça calabresa acebolada, batata frita, mandioca na manteiga, polenta e molhos da casa.'
    },
    {
        id: 3,
        category: 'buffet',
        name: 'Buffet Livre Variado',
        tag: 'Buffet',
        price: 'R$ 54,90 / pessoa',
        info: 'À vontade no salão',
        extra: 'Mais de 25 opções quentes e frias',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Variedade diária de carnes, massas, feijoada/feijão tropeiro, saladas frescas e pratos quentes.',
        fullDesc: 'Buffet completo preparado diariamente com ingredientes frescos: pratos quentes variados, massas, carnes assadas, acompanhamentos tradicionais e bancada completa de saladas.'
    },
    {
        id: 4,
        category: 'buffet',
        name: 'Marmitex Caprichado da Casa',
        tag: 'Buffet',
        price: 'A partir de R$ 28,90',
        info: 'Retirada ou entrega',
        extra: 'Opções executiva, comercial e família',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Monte com os pratos do dia, carnes grelhadas, arroz, feijão, massas e saladas.',
        fullDesc: 'Ideal para o dia a dia: escolha entre opções de carne bovina, frango, peixe ou churrasco, acompanhadas de arroz, feijão, guarnições quentes e salada fresca.'
    },
    {
        id: 5,
        category: 'picadao',
        name: 'Porção Mista de Boteco & Brasa',
        tag: 'Porção',
        price: 'R$ 79,90',
        info: 'Serve 2 a 3 pessoas',
        extra: 'Ideal para acompanhar bebidas',
        image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Combinação de contra-filé na chapa, frango a passarinho, calabresa, fritas e molho verde.',
        fullDesc: 'Porção generosa para abrir os trabalhos: tiras de contra-filé, frango empanado/grelhado, rodelas de calabresa, batatas douradas, farofa e maionese temperada.'
    },
    {
        id: 6,
        category: 'sobremesas',
        name: 'Sobremesas Caseiras & Bebidas',
        tag: 'Sobremesa',
        price: 'A partir de R$ 16,90',
        info: 'Diversas opções',
        extra: 'Pudim, tortas, sucos e cervejas geladas',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Pudim de leite condensado, tortas geladas, mousses, sucos naturais e cervejas bem geladas.',
        fullDesc: 'Finalize sua refeição com nossas sobremesas feitas na casa e acompanhe com sucos naturais, refrigerantes, águas ou cervejas trincando.'
    }
];

// Galeria para Lightbox
const galleryData = [
    {
        src: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1400&q=90',
        caption: 'Churrasco — Cortes Suculentos na Brasa'
    },
    {
        src: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=1400&q=90',
        caption: 'Picadão — Tábua Farta para Compartilhar'
    },
    {
        src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=90',
        caption: 'Buffet Variado — Pratos Quentes Todos os Dias'
    },
    {
        src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=90',
        caption: 'Buffet — Saladas Frescas & Guarnições'
    },
    {
        src: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1400&q=90',
        caption: 'Sobremesas — Doces Caseiros do Endres'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) {
        lucide.createIcons();
    }

    // 1. Navbar & Menu Mobile
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
        });
    });

    // 2. Renderização e Filtros do Cardápio
    const menuGrid = document.getElementById('menu-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderMenu(filter = 'todos') {
        const filtered = filter === 'todos'
            ? menuItems
            : menuItems.filter(item => item.category === filter);

        menuGrid.innerHTML = filtered.map(item => `
            <article class="menu-card" data-id="${item.id}">
                <div class="menu-card-img">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <span class="menu-badge">${item.tag}</span>
                </div>
                <div class="menu-card-body">
                    <div class="menu-card-header">
                        <h3 class="menu-card-title">${item.name}</h3>
                        <span class="menu-card-price">${item.price}</span>
                    </div>
                    <p class="menu-card-desc">${item.shortDesc}</p>
                    <div class="menu-card-footer">
                        <span>${item.info}</span>
                        <span>Detalhes &rarr;</span>
                    </div>
                </div>
            </article>
        `).join('');

        document.querySelectorAll('.menu-card').forEach(card => {
            card.addEventListener('click', () => {
                openDishModal(Number(card.dataset.id));
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.filter);
        });
    });

    renderMenu();

    // 3. Modal de Detalhes
    const dishModal = document.getElementById('dish-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.getElementById('close-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');

    function openDishModal(id) {
        const dish = menuItems.find(item => item.id === id);
        if (!dish) return;

        modalBody.innerHTML = `
            <img src="${dish.image}" alt="${dish.name}" class="modal-dish-img">
            <div class="modal-dish-info">
                <span class="section-tag">${dish.tag} &bull; ${dish.price}</span>
                <h2 class="section-title" style="font-size: 1.85rem; margin-bottom: 10px;">${dish.name}</h2>
                <p style="color: var(--text-muted); font-size: 0.98rem;">${dish.fullDesc}</p>
                <div class="modal-dish-meta">
                    <span class="meta-pill">${dish.info}</span>
                    <span class="meta-pill">${dish.extra}</span>
                </div>
                <a href="#reservas" class="btn btn-red btn-full" id="modal-order-cta">
                    Reservar / Encomendar Agora
                </a>
            </div>
        `;

        dishModal.classList.add('open');
        dishModal.setAttribute('aria-hidden', 'false');

        document.getElementById('modal-order-cta').addEventListener('click', closeDishModal);
    }

    function closeDishModal() {
        dishModal.classList.remove('open');
        dishModal.setAttribute('aria-hidden', 'true');
    }

    closeModalBtn.addEventListener('click', closeDishModal);
    modalBackdrop.addEventListener('click', closeDishModal);

    // 4. Galeria Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    let currentPhotoIndex = 0;

    function updateLightbox(index) {
        currentPhotoIndex = (index + galleryData.length) % galleryData.length;
        lightboxImg.src = galleryData[currentPhotoIndex].src;
        lightboxCaption.textContent = galleryData[currentPhotoIndex].caption;
    }

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            updateLightbox(Number(item.dataset.index));
            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
    });

    lightboxPrev.addEventListener('click', () => updateLightbox(currentPhotoIndex - 1));
    lightboxNext.addEventListener('click', () => updateLightbox(currentPhotoIndex + 1));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDishModal();
            lightbox.classList.remove('open');
        }
        if (lightbox.classList.contains('open')) {
            if (e.key === 'ArrowLeft') updateLightbox(currentPhotoIndex - 1);
            if (e.key === 'ArrowRight') updateLightbox(currentPhotoIndex + 1);
        }
    });

    // 5. Formulário de Reserva & Encomenda
    const resForm = document.getElementById('reservation-form');
    const resSuccess = document.getElementById('reservation-success');
    const successDetails = document.getElementById('success-details');
    const resCode = document.getElementById('res-code');
    const newResBtn = document.getElementById('new-reservation-btn');
    const dateInput = document.getElementById('res-date');
    const phoneInput = document.getElementById('res-phone');

    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;

    phoneInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 11);
        if (v.length > 6) {
            v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
        } else if (v.length > 2) {
            v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
        }
        e.target.value = v;
    });

    resForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('res-name');
        const type = document.getElementById('res-type').value;
        const guests = document.getElementById('res-guests').value;

        let valid = true;
        [nameInput, phoneInput, dateInput].forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                valid = false;
            } else {
                field.classList.remove('error');
            }
        });

        if (!valid) return;

        const formattedDate = dateInput.value.split('-').reverse().join('/');
        const randomCode = 'END-' + Math.floor(1000 + Math.random() * 9000);

        successDetails.textContent = `Obrigado, ${nameInput.value.trim()}! Seu pedido de "${type}" (${guests}) para o dia ${formattedDate} foi registado no Endres Restaurante.`;
        resCode.textContent = randomCode;

        resForm.style.display = 'none';
        resSuccess.classList.remove('hidden');
    });

    newResBtn.addEventListener('click', () => {
        resForm.reset();
        dateInput.value = today;
        resForm.style.display = 'block';
        resSuccess.classList.add('hidden');
    });

    // 6. Animação Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});