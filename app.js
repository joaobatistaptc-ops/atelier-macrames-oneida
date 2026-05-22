/* ==========================================================================
   ATELIER MACRAMÉS ONEIDA - INTERACTIVE APPLICATION CODE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. DYNAMIC DATA SYSTEM (LOCALSTORAGE + data.json DEPLOY SYNC)
  // ==========================================================================
  
  // High-fidelity fallback configuration in case data.json fetch fails (e.g. offline file:// protocol)
  const fallbackData = {
    "slogan": "Macramés Oneida: Onde a Arte do Nó Encontra a Elegância Exclusiva.",
    "instagram": "https://instagram.com/ateliermacramesoneida",
    "pinterest": "https://pinterest.com/ateliermacramesoneida",
    "whatsapp": "https://wa.me/5511988887777",
    "address": "Rua das Rendas Orgânicas, 142 — Vila Madalena, São Paulo - SP",
    "hours": "Segunda a Sexta: 10h às 18h | Sábados: 10h às 14h (Visitas sob agendamento)",
    "phone": "(11) 98888-7777",
    "latitude": -23.5539,
    "longitude": -46.6890,
    "products": [
      {
        "id": "aurora",
        "category": "paineis",
        "categoryName": "Painel",
        "name": "Painel Aurora",
        "price": 980,
        "img": "assets/painel_aurora.png",
        "desc": "Escultura têxtil de grandes proporções em algodão cru reciclado, tecida meticulosamente sobre um galho nobre de madeira coletada na praia. Ideal para cabeceiras ou salas integradas de pé direito alto.",
        "badge": "Destaque"
      },
      {
        "id": "flora",
        "category": "suportes",
        "categoryName": "Suporte",
        "name": "Suporte Flora",
        "price": 240,
        "img": "assets/suporte_flora.png",
        "desc": "Suporte duplo de plantas em macramê com desenhos de nós florais complexos e miçangas de madeira polida. A sustentação de dois vasos de cerâmica traz o frescor verde da natureza com absoluta classe tridimensional.",
        "badge": ""
      },
      {
        "id": "luna",
        "category": "luminarias",
        "categoryName": "Luminária",
        "name": "Luminária Luna",
        "price": 520,
        "img": "assets/luminaria_luna.png",
        "desc": "Cúpula de pendente boho esculpida à mão com tramas vazadas de macramê que, ao acender da luz, filtram padrões geométricos ricos e projetam uma atmosfera mágica e acolhedora nas paredes do ambiente.",
        "badge": "Exclusivo"
      },
      {
        "id": "solis",
        "category": "paineis",
        "categoryName": "Painel",
        "name": "Painel Solis",
        "price": 780,
        "img": "assets/painel_solis.png",
        "desc": "Tapestry moderno em algodão orgânico tingido de forma natural com tons de argila terracota pura. Apresenta uma sobreposição circular inspirada na luz do sol e franjas volumosas com caimento premium.",
        "badge": ""
      },
      {
        "id": "terra",
        "category": "suportes",
        "categoryName": "Suporte",
        "name": "Suporte Terra",
        "price": 190,
        "img": "assets/suporte_terra.png",
        "desc": "Design rústico-chique combinando o tom cru do algodão e a robustez da fibra de juta natural torcida. Fixado em cavilha de pinus tratada, acomoda perfeitamente vasos terracota de tamanho médio e grande.",
        "badge": ""
      },
      {
        "id": "stella",
        "category": "luminarias",
        "categoryName": "Luminária",
        "name": "Luminária Stella",
        "price": 890,
        "img": "assets/luminaria_stella.png",
        "desc": "Lustre pendente majestoso de três camadas concêntricas de franjas esculturais. Um objeto de design luxuoso que mescla o estilo escandinavo e o espírito boho-chic com acabamento impecável.",
        "badge": ""
      }
    ]
  };

  let siteData = null;

  // Initialize and load site data
  const initDynamicData = async () => {
    // Check localStorage first for saved modifications
    const stored = localStorage.getItem('macrames_site_data');
    if (stored) {
      try {
        siteData = JSON.parse(stored);
        renderPageContent(siteData);
        return;
      } catch (err) {
        console.error("Erro ao ler localStorage. Recarregando padrão...", err);
      }
    }

    // Try fetching from data.json file
    try {
      const res = await fetch('data.json');
      if (res.ok) {
        siteData = await res.json();
      } else {
        siteData = fallbackData;
      }
    } catch (e) {
      console.warn("CORS/Erro ao buscar data.json. Carregando dados integrados de segurança...", e);
      siteData = fallbackData;
    }

    // Cache local
    localStorage.setItem('macrames_site_data', JSON.stringify(siteData));
    renderPageContent(siteData);
  };

  // Render text content and products dynamically across the page
  const renderPageContent = (data) => {
    // 1. Text elements
    document.querySelectorAll('.slogan-text').forEach(el => el.textContent = data.slogan);
    document.querySelectorAll('.footer-slogan').forEach(el => el.textContent = `"${data.slogan}"`);
    
    // 2. Contacts and info
    document.querySelectorAll('.detail-address').forEach(el => el.textContent = `🏡 ${data.address}`);
    document.querySelectorAll('.detail-hours').forEach(el => el.textContent = `🕒 ${data.hours}`);
    document.querySelectorAll('.detail-phone').forEach(el => el.textContent = `📞 WhatsApp: ${data.phone}`);
    
    // 3. Social connections
    const igBtn = document.getElementById('footer-instagram');
    const pinBtn = document.getElementById('footer-pinterest');
    const waBtn = document.getElementById('footer-whatsapp');
    
    if (igBtn) igBtn.href = data.instagram;
    if (pinBtn) pinBtn.href = data.pinterest;
    if (waBtn) waBtn.href = data.whatsapp;

    // 4. Products grid rendering
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
      productGrid.innerHTML = '';
      
      if (!data.products || data.products.length === 0) {
        productGrid.innerHTML = '<p class="text-center" style="grid-column: 1/-1; padding: 3rem 0; color: var(--text-muted);">Nenhum produto cadastrado no momento.</p>';
        return;
      }

      data.products.forEach(p => {
        const badgeHTML = p.badge ? `<div class="product-badge">${p.badge}</div>` : '';
        const priceStr = parseFloat(p.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        
        const card = document.createElement('article');
        card.className = 'product-card animate-on-scroll revealed'; // instantly revealed for smooth render
        card.setAttribute('data-category', p.category);
        card.setAttribute('data-id', p.id);
        card.setAttribute('data-name', p.name);
        card.setAttribute('data-desc', p.desc);
        card.setAttribute('data-price', p.price);
        card.setAttribute('data-img', p.img);
        
        card.innerHTML = `
          <div class="product-image-container">
            <img src="${p.img}" alt="${p.name} - Atelier Macramés Oneida" class="product-img" loading="lazy">
            ${badgeHTML}
            <div class="product-overlay">
              <button class="btn btn-bronze view-details-btn">Ver Detalhes</button>
            </div>
          </div>
          <div class="product-info">
            <span class="product-cat">${p.categoryName || getCategoryLabel(p.category)}</span>
            <h3 class="product-title">${p.name}</h3>
            <p class="product-price">${priceStr}</p>
          </div>
        `;
        
        productGrid.appendChild(card);
      });

      // Re-register click handlers for "Ver Detalhes"
      productGrid.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const card = e.target.closest('.product-card');
          openProductDetails(card);
        });
      });
    }

    // Trigger visual estimations calculations so the form is aligned
    calculateEstimatedQuote();

    // 5. Leaflet Map dynamic update
    const mapLat = data.latitude !== undefined ? data.latitude : -23.5539;
    const mapLng = data.longitude !== undefined ? data.longitude : -46.6890;
    renderMap(mapLat, mapLng, data.address);
  };

  const getCategoryLabel = (category) => {
    if (category === 'paineis') return 'Painel';
    if (category === 'suportes') return 'Suporte';
    if (category === 'luminarias') return 'Luminária';
    return 'Outros';
  };

  // ==========================================================================
  // 2. GLOBAL ELEMENT REFS & SETUP
  // ==========================================================================
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  
  // Mobile menu elements
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNavOverlay = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // ==========================================================================
  // 3. HEADER SCROLL & ACTIVE NAV HIGHLIGHT
  // ==========================================================================
  
  // Sticky header background transition
  const handleHeaderScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // check on page load

  // Active section highlights via IntersectionObserver
  const navObserverOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // focused viewport band
    threshold: 0
  };

  const navObserverCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update desktop links
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const navObserver = new IntersectionObserver(navObserverCallback, navObserverOptions);
  sections.forEach(section => navObserver.observe(section));

  // ==========================================================================
  // 4. RESPONSIVE MOBILE NAVIGATION MENU
  // ==========================================================================
  const toggleMobileMenu = () => {
    const isOpen = mobileNavOverlay.classList.contains('open');
    if (isOpen) {
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileNavOverlay.classList.remove('open');
      mobileNavOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    } else {
      mobileToggle.classList.add('active');
      mobileToggle.setAttribute('aria-expanded', 'true');
      mobileNavOverlay.classList.add('open');
      mobileNavOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  };

  mobileToggle.addEventListener('click', toggleMobileMenu);
  
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNavOverlay.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 991 && mobileNavOverlay.classList.contains('open')) {
      toggleMobileMenu();
    }
  });

  // ==========================================================================
  // 5. SCROLL REVEAL EFFECT (ANIMATED ENTRANCE)
  // ==========================================================================
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const revealObserverCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealObserverCallback, revealObserverOptions);
  const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
  elementsToAnimate.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // 6. DYNAMIC CATEGORY FILTERING (COLLECTIONS GRID)
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productGrid = document.getElementById('product-grid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      // Grid visual transition
      productGrid.style.opacity = '0.3';
      productGrid.style.transition = 'opacity 0.2s ease-out';

      setTimeout(() => {
        const cards = productGrid.querySelectorAll('.product-card');
        cards.forEach(card => {
          const category = card.getAttribute('data-category');
          
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
        
        productGrid.style.opacity = '1';
      }, 200);
    });
  });

  // ==========================================================================
  // 7. DETAIL POPUP DIALOG WITH TEXTURE ZOOM PANNING & WHATSAPP CHECKOUT
  // ==========================================================================
  const modal = document.getElementById('detail-modal');
  const modalCloseBtn = document.querySelector('.modal-close-btn');
  
  // Modal detail nodes
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalCat = document.getElementById('modal-cat');
  const modalPrice = document.getElementById('modal-price');
  const modalDesc = document.getElementById('modal-desc');
  const modalCtaBtn = document.getElementById('modal-cta-btn');
  
  const zoomViewport = document.getElementById('zoom-viewport');

  // Open Modal Details handler
  const openProductDetails = (card) => {
    const prodId = card.getAttribute('data-id');
    const product = siteData.products.find(p => p.id === prodId);
    if (!product) return;

    const priceStr = parseFloat(product.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const categoryName = getCategoryLabel(product.category);

    // Populate data
    modalImg.src = product.img;
    modalImg.alt = `Trama aproximada da textura de ${product.name}`;
    modalTitle.textContent = product.name;
    modalCat.textContent = categoryName;
    modalPrice.textContent = priceStr;
    modalDesc.textContent = product.desc;
    
    // Dynamic WhatsApp checkout buy generator
    const whatsappCheckoutBtn = document.getElementById('modal-whatsapp-checkout-btn');
    if (whatsappCheckoutBtn) {
      const cleanPhone = siteData.phone.replace(/\D/g, '');
      const defaultPhone = cleanPhone || '5511988887777';
      const checkoutText = `Olá Oneida! Vi o lindo "${product.name}" por ${priceStr} no site do Atelier e gostaria de encomendá-lo!`;
      whatsappCheckoutBtn.href = `https://wa.me/${defaultPhone}?text=${encodeURIComponent(checkoutText)}`;
    }
    
    // Set customized CTA leading directly to quote form with pre-filled type
    const handleCtaClick = () => {
      const typeSelect = document.getElementById('piece-type');
      let typeVal = 'painel';
      if (product.category === 'suportes') typeVal = 'suporte';
      if (product.category === 'luminarias') typeVal = 'luminaria';
      
      typeSelect.value = typeVal;
      // Trigger dynamic calculations updates
      typeSelect.dispatchEvent(new Event('change'));
      
      modal.close();
    };

    const newCta = modalCtaBtn.cloneNode(true);
    modalCtaBtn.parentNode.replaceChild(newCta, modalCtaBtn);
    newCta.addEventListener('click', handleCtaClick);

    // Reset zoom styles on image reload
    modalImg.style.transform = 'scale(1)';
    modalImg.style.transformOrigin = 'center center';

    // Show native modal
    modal.showModal();
  };

  // Close handler
  const closeModalDetails = () => {
    modal.close();
  };
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModalDetails);

  // Accessibility dismiss click for Safari / older browser (Light dismissal)
  if (modal && !('closedBy' in HTMLDialogElement.prototype)) {
    modal.addEventListener('click', (event) => {
      if (event.target !== modal) return;
      const rect = modal.getBoundingClientRect();
      const isInside = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );
      if (!isInside) {
        modal.close();
      }
    });
  }

  // Extreme Luxury Texture Magnifier (Zoom and Track)
  if (zoomViewport) {
    zoomViewport.addEventListener('mousemove', (e) => {
      const rect = zoomViewport.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      modalImg.style.transformOrigin = `${x}% ${y}%`;
      modalImg.style.transform = 'scale(2.2)'; // 2.2x macro zoom
    });

    zoomViewport.addEventListener('mouseleave', () => {
      modalImg.style.transformOrigin = 'center center';
      modalImg.style.transform = 'scale(1)';
    });
  }

  // ==========================================================================
  // 8. INTELLIGENT CUSTOM PIECE BUDGET CALCULATOR
  // ==========================================================================
  const customForm = document.getElementById('custom-quote-form');
  const typeSelect = document.getElementById('piece-type');
  const widthSlider = document.getElementById('piece-width');
  const heightSlider = document.getElementById('piece-height');
  
  const widthValDisplay = document.getElementById('width-val');
  const heightValDisplay = document.getElementById('height-val');
  const budgetTickerValue = document.getElementById('estimated-price');
  
  const previewWeave = document.getElementById('preview-weave');
  const previewFringe = document.getElementById('preview-fringe');

  const calculateEstimatedQuote = () => {
    if (!typeSelect || !widthSlider || !heightSlider) return;

    const type = typeSelect.value || 'painel';
    const width = parseFloat(widthSlider.value);
    const height = parseFloat(heightSlider.value);
    
    // Update labels text
    if (widthValDisplay) widthValDisplay.textContent = width;
    if (heightValDisplay) heightValDisplay.textContent = height;

    const widthFactor = width / 120;
    const heightFactor = height / 140;
    
    document.documentElement.style.setProperty('--preview-width-scale', widthFactor);
    document.documentElement.style.setProperty('--preview-height-scale', heightFactor);

    const area = width * height;
    let baseCost = 250;
    let costPerCm2 = 0.05;

    if (previewWeave && previewFringe) {
      switch (type) {
        case 'painel':
          baseCost = 350;
          costPerCm2 = 0.045;
          previewWeave.style.background = `
            repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(230, 218, 201, 0.9) 4px, rgba(230, 218, 201, 0.9) 8px),
            repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(179, 139, 77, 0.08) 15px, rgba(179, 139, 77, 0.08) 30px)
          `;
          previewFringe.style.height = `calc(45px * var(--preview-height-scale))`;
          break;
        case 'suporte':
          baseCost = 130;
          costPerCm2 = 0.025;
          previewWeave.style.background = `
            repeating-linear-gradient(90deg, transparent, transparent 12px, rgba(220, 205, 185, 0.95) 12px, rgba(220, 205, 185, 0.95) 16px)
          `;
          previewFringe.style.height = `calc(70px * var(--preview-height-scale))`;
          break;
        case 'luminaria':
          baseCost = 290;
          costPerCm2 = 0.055;
          previewWeave.style.background = `
            radial-gradient(circle, rgba(179, 139, 77, 0.1) 20%, transparent 60%),
            repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(230, 218, 201, 0.85) 8px, rgba(230, 218, 201, 0.85) 12px)
          `;
          previewFringe.style.height = `calc(30px * var(--preview-height-scale))`;
          break;
        default:
          baseCost = 250;
          costPerCm2 = 0.04;
          previewWeave.style.background = `
            repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(230, 218, 201, 0.9) 6px, rgba(230, 218, 201, 0.9) 10px)
          `;
          previewFringe.style.height = `calc(50px * var(--preview-height-scale))`;
      }
    }

    const computedPrice = (area * costPerCm2) + baseCost;
    
    // Range brackets
    const minVal = Math.round((computedPrice * 0.9) / 10) * 10;
    const maxVal = Math.round((computedPrice * 1.1) / 10) * 10;

    if (budgetTickerValue) {
      budgetTickerValue.textContent = `R$ ${minVal} - R$ ${maxVal}`;
    }
  };

  if (typeSelect) typeSelect.addEventListener('change', calculateEstimatedQuote);
  if (widthSlider) widthSlider.addEventListener('input', calculateEstimatedQuote);
  if (heightSlider) heightSlider.addEventListener('input', calculateEstimatedQuote);

  // ==========================================================================
  // 9. FILE UPLOAD HANDLER & DRAG-AND-DROP PREVIEWS (INSPIRATIONS)
  // ==========================================================================
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('inspiration-img');
  const dropZonePrompt = document.getElementById('drop-zone-prompt');
  const dropZonePreview = document.getElementById('drop-zone-preview');
  const previewThumbnailImg = document.getElementById('preview-thumbnail-img');
  const previewFileName = document.getElementById('preview-file-name');
  const removePreviewBtn = document.getElementById('remove-preview-btn');

  if (dropZone && fileInput) {
    ['dragenter', 'dragover'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
      }, false);
    });

    dropZone.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        fileInput.files = files;
        handleUploadedFile(files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleUploadedFile(e.target.files[0]);
      }
    });

    const handleUploadedFile = (file) => {
      if (!file.type.startsWith('image/')) {
        alert('Por favor, envie apenas arquivos de imagem.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('O limite de upload da imagem é de 5MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        previewThumbnailImg.src = e.target.result;
        previewFileName.textContent = file.name;
        dropZonePrompt.style.display = 'none';
        dropZonePreview.style.display = 'flex';
      };
      reader.readAsDataURL(file);
    };

    if (removePreviewBtn) {
      removePreviewBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        fileInput.value = '';
        dropZonePreview.style.display = 'none';
        dropZonePrompt.style.display = 'block';
      });
    }
  }

  // ==========================================================================
  // 10. FORM VALIDATIONS & PREMIUM SUBMISSION SIMULATIONS
  // ==========================================================================
  const validateField = (input, errorSpan) => {
    if (!input) return true;
    let isValid = true;
    
    if (input.required && !input.value.trim()) {
      isValid = false;
    } else if (input.type === 'email' && input.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value.trim())) {
        isValid = false;
      }
    }

    if (!isValid) {
      input.classList.add('invalid');
      if (errorSpan) errorSpan.style.display = 'block';
    } else {
      input.classList.remove('invalid');
      if (errorSpan) errorSpan.style.display = 'none';
    }

    return isValid;
  };

  // Quote form submission
  const quoteName = document.getElementById('quote-name');
  const quoteEmail = document.getElementById('quote-email');
  const errPieceType = document.getElementById('err-piece-type');
  const errQuoteName = document.getElementById('err-quote-name');
  const errQuoteEmail = document.getElementById('err-quote-email');
  const quoteSuccessCard = document.getElementById('quote-success-card');
  const resetQuoteBtn = document.getElementById('reset-quote-btn');

  if (customForm) {
    customForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isTypeValid = validateField(typeSelect, errPieceType);
      const isNameValid = validateField(quoteName, errQuoteName);
      const isEmailValid = validateField(quoteEmail, errQuoteEmail);

      if (isTypeValid && isNameValid && isEmailValid) {
        const submitBtn = document.getElementById('quote-submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnSpinner = submitBtn.querySelector('.btn-spinner');

        submitBtn.disabled = true;
        btnText.textContent = 'Enviando Projeto...';
        btnSpinner.style.display = 'inline-block';

        setTimeout(() => {
          customForm.reset();
          if (fileInput) fileInput.value = '';
          if (dropZonePreview) dropZonePreview.style.display = 'none';
          if (dropZonePrompt) dropZonePrompt.style.display = 'block';
          calculateEstimatedQuote();

          submitBtn.disabled = false;
          btnText.textContent = 'Enviar Pedido de Orçamento';
          btnSpinner.style.display = 'none';

          customForm.style.display = 'none';
          if (quoteSuccessCard) quoteSuccessCard.style.display = 'block';
        }, 1800);
      }
    });

    if (resetQuoteBtn) {
      resetQuoteBtn.addEventListener('click', () => {
        if (quoteSuccessCard) quoteSuccessCard.style.display = 'none';
        customForm.style.display = 'flex';
      });
    }
  }

  // Direct contact form submission
  const contactForm = document.getElementById('contact-direct-form');
  const contactName = document.getElementById('contact-name');
  const contactEmail = document.getElementById('contact-email');
  const contactMsg = document.getElementById('contact-message');
  
  const errContactName = document.getElementById('err-contact-name');
  const errContactEmail = document.getElementById('err-contact-email');
  const errContactMsg = document.getElementById('err-contact-message');
  
  const contactSuccessCard = document.getElementById('contact-success-card');
  const resetContactBtn = document.getElementById('reset-contact-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateField(contactName, errContactName);
      const isEmailValid = validateField(contactEmail, errContactEmail);
      const isMsgValid = validateField(contactMsg, errContactMsg);

      if (isNameValid && isEmailValid && isMsgValid) {
        const submitBtn = document.getElementById('contact-submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnSpinner = submitBtn.querySelector('.btn-spinner');

        submitBtn.disabled = true;
        btnText.textContent = 'Enviando Mensagem...';
        btnSpinner.style.display = 'inline-block';

        setTimeout(() => {
          contactForm.reset();
          
          submitBtn.disabled = false;
          btnText.textContent = 'Enviar Mensagem';
          btnSpinner.style.display = 'none';

          contactForm.style.display = 'none';
          if (contactSuccessCard) contactSuccessCard.style.display = 'block';
        }, 1500);
      }
    });

    if (resetContactBtn) {
      resetContactBtn.addEventListener('click', () => {
        if (contactSuccessCard) contactSuccessCard.style.display = 'none';
        contactForm.style.display = 'flex';
      });
    }
  }

  // Real-time validations triggers
  const fieldValidationMappings = [
    { input: typeSelect, err: errPieceType },
    { input: quoteName, err: errQuoteName },
    { input: quoteEmail, err: errQuoteEmail },
    { input: contactName, err: errContactName },
    { input: contactEmail, err: errContactEmail },
    { input: contactMsg, err: errContactMsg }
  ];

  fieldValidationMappings.forEach(mapping => {
    if (mapping.input) {
      mapping.input.addEventListener('input', () => validateField(mapping.input, mapping.err));
      mapping.input.addEventListener('blur', () => validateField(mapping.input, mapping.err));
    }
  });

  // ==========================================================================
  // 11. SECURE VISUAL EDITOR / ADMIN DASHBOARD LOGIC (🔒 EXCLUSIVE OWNER PANEL)
  // ==========================================================================
  const adminTrigger = document.getElementById('admin-trigger');
  const adminModal = document.getElementById('admin-modal');
  const adminCloseBtn = document.getElementById('admin-close-btn');
  
  const loginPane = document.getElementById('admin-login-pane');
  const loginForm = document.getElementById('admin-login-form');
  const loginError = document.getElementById('admin-login-error');
  const passwordField = document.getElementById('admin-password');
  
  const dashboardPane = document.getElementById('admin-dashboard-pane');
  const tabButtons = document.querySelectorAll('.admin-tab-btn');
  const tabPanels = document.querySelectorAll('.admin-tab-content');
  
  const settingsForm = document.getElementById('admin-settings-form');
  const managerMain = document.getElementById('product-manager-main');
  const productListContainer = document.getElementById('product-manager-list');
  const addProductTrigger = document.getElementById('add-product-trigger');
  const cancelProductEdit = document.getElementById('cancel-product-edit');
  const editorSubpane = document.getElementById('product-editor-subpane');
  const editorSubpaneTitle = document.getElementById('editor-subpane-title');
  
  const productEditorForm = document.getElementById('product-editor-form');
  const editProdIdField = document.getElementById('edit-product-id-field');
  const prodEditImgFile = document.getElementById('prod-edit-img-file');
  const prodEditDropZone = document.getElementById('prod-edit-drop-zone');
  const prodEditPrompt = document.getElementById('prod-edit-prompt');
  const prodEditPreview = document.getElementById('prod-edit-preview');
  const prodEditPreviewImg = document.getElementById('prod-edit-preview-img');
  const prodEditFileName = document.getElementById('prod-edit-file-name');
  const prodEditRemovePreviewBtn = document.getElementById('prod-edit-remove-preview-btn');
  const prodEditImgPath = document.getElementById('prod-edit-img-path');
  
  const exportJsonBtn = document.getElementById('export-json-btn');
  const adminLogoutBtn = document.getElementById('admin-logout-btn');

  // Trigger admin dialogue
  if (adminTrigger && adminModal) {
    adminTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      adminModal.showModal();
    });

    if (adminCloseBtn) {
      adminCloseBtn.addEventListener('click', () => {
        adminModal.close();
      });
    }

    // Modal close resets login view
    adminModal.addEventListener('close', () => {
      dashboardPane.style.display = 'none';
      loginPane.style.display = 'flex';
      passwordField.value = '';
      loginError.style.display = 'none';
      editorSubpane.style.display = 'none';
      managerMain.style.display = 'block';
    });
  }

  // Password authenticator gate
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (passwordField.value === 'oneida2026') {
        loginError.style.display = 'none';
        passwordField.value = '';
        
        loginPane.style.display = 'none';
        dashboardPane.style.display = 'flex';
        
        // Open Tab 1 by default
        tabButtons[0].click();
        
        // Load initial values to form fields
        populateAdminPanelFields();
      } else {
        loginError.style.display = 'block';
      }
    });
  }

  // Tab switching mechanisms
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const targetId = btn.getAttribute('data-tab');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  const populateAdminPanelFields = () => {
    // Tab 1 Settings values
    document.getElementById('edit-slogan').value = siteData.slogan;
    document.getElementById('edit-instagram').value = siteData.instagram;
    document.getElementById('edit-pinterest').value = siteData.pinterest;
    document.getElementById('edit-whatsapp').value = siteData.whatsapp;
    document.getElementById('edit-phone').value = siteData.phone;
    document.getElementById('edit-address').value = siteData.address;
    document.getElementById('edit-hours').value = siteData.hours;
    document.getElementById('edit-latitude').value = siteData.latitude !== undefined ? siteData.latitude : -23.5539;
    document.getElementById('edit-longitude').value = siteData.longitude !== undefined ? siteData.longitude : -46.6890;
    
    // Tab 2 Product list
    renderAdminProductManagerList();
  };

  // Settings form saving
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      siteData.slogan = document.getElementById('edit-slogan').value;
      siteData.instagram = document.getElementById('edit-instagram').value;
      siteData.pinterest = document.getElementById('edit-pinterest').value;
      siteData.whatsapp = document.getElementById('edit-whatsapp').value;
      siteData.phone = document.getElementById('edit-phone').value;
      siteData.address = document.getElementById('edit-address').value;
      siteData.hours = document.getElementById('edit-hours').value;
      siteData.latitude = parseFloat(document.getElementById('edit-latitude').value) || -23.5539;
      siteData.longitude = parseFloat(document.getElementById('edit-longitude').value) || -46.6890;
      
      localStorage.setItem('macrames_site_data', JSON.stringify(siteData));
      renderPageContent(siteData);
      
      alert('Configurações salvas e aplicadas visualmente com sucesso!');
    });
  }

  // Helper to search coordinates by address (OSM Nominatim API)
  const searchCoordsBtn = document.getElementById('search-coords-btn');
  if (searchCoordsBtn) {
    searchCoordsBtn.addEventListener('click', () => {
      const address = document.getElementById('edit-address').value.trim();
      if (!address) {
        alert('Por favor, digite um endereço antes de buscar no mapa.');
        return;
      }

      const originalText = searchCoordsBtn.innerHTML;
      searchCoordsBtn.innerHTML = '⌛ Buscando...';
      searchCoordsBtn.disabled = true;

      // Call OpenStreetMap Nominatim Search API
      fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`)
        .then(res => res.json())
        .then(data => {
          if (data && data.length > 0) {
            const lat = parseFloat(data[0].lat);
            const lon = parseFloat(data[0].lon);
            document.getElementById('edit-latitude').value = lat;
            document.getElementById('edit-longitude').value = lon;
            
            // Re-render map in real-time within dashboard if wanted, or simply notify
            alert(`Endereço localizado com sucesso!\n\nLatitude: ${lat}\nLongitude: ${lon}\n\nO mapa no site será atualizado assim que você clicar em "Salvar Configurações".`);
          } else {
            alert('Não conseguimos localizar este endereço automaticamente. Por favor, verifique a ortografia do endereço ou digite a Latitude/Longitude manualmente.');
          }
        })
        .catch(err => {
          console.error('Erro de busca no geocodificador Nominatim:', err);
          alert('Houve um erro de rede ao tentar localizar o endereço. Verifique sua conexão e tente novamente, ou insira as coordenadas manualmente.');
        })
        .finally(() => {
          searchCoordsBtn.innerHTML = originalText;
          searchCoordsBtn.disabled = false;
        });
    });
  }

  // Product Manager lists rendering
  const renderAdminProductManagerList = () => {
    if (!productListContainer) return;
    productListContainer.innerHTML = '';
    
    if (!siteData.products || siteData.products.length === 0) {
      productListContainer.innerHTML = '<p style="font-size:0.8rem; color:var(--text-muted); text-align:center; padding: 2rem 0;">Nenhum produto cadastrado.</p>';
      return;
    }

    siteData.products.forEach((p, index) => {
      const item = document.createElement('div');
      item.className = 'product-manager-item';
      item.innerHTML = `
        <div class="mgr-item-left">
          <img src="${p.img}" alt="" class="mgr-item-thumb">
          <div class="mgr-item-details">
            <span class="mgr-item-name">${p.name}</span>
            <span class="mgr-item-price">R$ ${p.price} &middot; <small style="color:var(--accent-bronze);">${getCategoryLabel(p.category)}</small></span>
          </div>
        </div>
        <div class="mgr-item-actions">
          <button type="button" class="btn-icon edit" data-index="${index}" title="Editar Produto">✏️</button>
          <button type="button" class="btn-icon delete" data-index="${index}" title="Excluir Produto">🗑️</button>
        </div>
      `;
      productListContainer.appendChild(item);
    });

    // Bind item actions
    productListContainer.querySelectorAll('.btn-icon.edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.target.closest('.btn-icon').getAttribute('data-index'));
        openProductEditorSubpane(idx);
      });
    });

    productListContainer.querySelectorAll('.btn-icon.delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.target.closest('.btn-icon').getAttribute('data-index'));
        const item = siteData.products[idx];
        if (confirm(`Tem certeza de que deseja excluir o produto "${item.name}" definitivamente do site?`)) {
          siteData.products.splice(idx, 1);
          localStorage.setItem('macrames_site_data', JSON.stringify(siteData));
          renderPageContent(siteData);
          renderAdminProductManagerList();
        }
      });
    });
  };

  // Product uploader additions / edits visual pane switches
  const openProductEditorSubpane = (idx) => {
    managerMain.style.display = 'none';
    editorSubpane.style.display = 'block';
    
    if (idx !== undefined) {
      // EDIT
      const p = siteData.products[idx];
      editProdIdField.value = idx.toString();
      editorSubpaneTitle.textContent = `Editar: ${p.name}`;
      
      document.getElementById('prod-edit-name').value = p.name;
      document.getElementById('prod-edit-category').value = p.category;
      document.getElementById('prod-edit-price').value = p.price;
      document.getElementById('prod-edit-badge').value = p.badge || '';
      document.getElementById('prod-edit-desc').value = p.desc;
      
      prodEditImgPath.value = p.img;
      prodEditPreviewImg.src = p.img;
      prodEditFileName.textContent = p.img.startsWith('data:') ? 'Imagem personalizada carregada' : p.img.split('/').pop();
      prodEditPrompt.style.display = 'none';
      prodEditPreview.style.display = 'flex';
    } else {
      // ADD
      productEditorForm.reset();
      editProdIdField.value = '';
      editorSubpaneTitle.textContent = 'Adicionar Novo Produto';
      
      prodEditImgFile.value = '';
      prodEditPreview.style.display = 'none';
      prodEditPrompt.style.display = 'block';
      prodEditImgPath.value = '';
    }
  };

  if (addProductTrigger) {
    addProductTrigger.addEventListener('click', () => {
      openProductEditorSubpane();
    });
  }

  if (cancelProductEdit) {
    cancelProductEdit.addEventListener('click', () => {
      editorSubpane.style.display = 'none';
      managerMain.style.display = 'block';
    });
  }

  // Base64 Product Image serialization uploader reader
  if (prodEditImgFile) {
    prodEditImgFile.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        const file = e.target.files[0];
        if (!file.type.startsWith('image/')) {
          alert('Por favor, envie apenas arquivos de imagem.');
          return;
        }
        
        const reader = new FileReader();
        reader.onload = (event) => {
          prodEditPreviewImg.src = event.target.result;
          prodEditFileName.textContent = file.name;
          prodEditImgPath.value = event.target.result; // store Base64 encoding
          
          prodEditPrompt.style.display = 'none';
          prodEditPreview.style.display = 'flex';
        };
        reader.readAsDataURL(file);
      }
    });

    if (prodEditRemovePreviewBtn) {
      prodEditRemovePreviewBtn.addEventListener('click', () => {
        prodEditImgFile.value = '';
        prodEditPreview.style.display = 'none';
        prodEditPrompt.style.display = 'block';
        prodEditImgPath.value = '';
      });
    }
  }

  // Product editor form submission
  if (productEditorForm) {
    productEditorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const indexStr = editProdIdField.value;
      const name = document.getElementById('prod-edit-name').value;
      const category = document.getElementById('prod-edit-category').value;
      const price = parseInt(document.getElementById('prod-edit-price').value);
      const badge = document.getElementById('prod-edit-badge').value;
      const desc = document.getElementById('prod-edit-desc').value;
      
      let img = prodEditImgPath.value;
      if (!img) {
        img = 'assets/hero_macrame.png'; // default fallback
      }
      
      const productItem = {
        id: indexStr !== '' ? siteData.products[parseInt(indexStr)].id : name.toLowerCase().replace(/\s+/g, '-').normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
        category: category,
        categoryName: getCategoryLabel(category),
        name: name,
        price: price,
        img: img,
        desc: desc,
        badge: badge
      };
      
      if (indexStr !== '') {
        // Edit existing
        siteData.products[parseInt(indexStr)] = productItem;
      } else {
        // Add new
        siteData.products.push(productItem);
      }
      
      // Save arrays
      localStorage.setItem('macrames_site_data', JSON.stringify(siteData));
      
      // Re-render
      renderPageContent(siteData);
      renderAdminProductManagerList();
      
      // Back to grid list
      editorSubpane.style.display = 'none';
      managerMain.style.display = 'block';
      
      alert('Produto salvo com sucesso no catálogo!');
    });
  }

  // Download export data.json downloader file
  if (exportJsonBtn) {
    exportJsonBtn.addEventListener('click', () => {
      // Export clean copy (prevent storing session settings)
      const dataCopy = JSON.parse(JSON.stringify(siteData));
      const cleanJSON = JSON.stringify(dataCopy, null, 2);
      
      const blob = new Blob([cleanJSON], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = 'data.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Admin Logout session reset
  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener('click', () => {
      dashboardPane.style.display = 'none';
      loginPane.style.display = 'flex';
      passwordField.value = '';
      loginError.style.display = 'none';
    });
  }

  // ==========================================================================
  // 12. LUXURY DYNAMIC HUE-FILTERED CARTOGRAPHIC MAP INTEGRATION (LEAFLET)
  // ==========================================================================
  let map = null;
  let mapMarker = null;

  const renderMap = (lat, lng, address) => {
    const mapLoader = document.getElementById('map-loader');
    
    try {
      if (!map) {
        // Initialize map frame (disable zooming with mouse scroll wheel for smooth scrolling)
        map = L.map('atelier-map', {
          scrollWheelZoom: false,
          zoomControl: true
        }).setView([lat, lng], 15);

        // Load CartoDB Voyager map tiles - neutral, elegant tiles perfect for filtering!
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
          maxZoom: 20
        }).addTo(map);

        // Hide loader once tiles have begun downloading and map triggers layout
        map.whenReady(() => {
          if (mapLoader) mapLoader.style.display = 'none';
        });

        // Create a gorgeous customized Leaflet icon using our Bronze accent
        const customBronzePin = L.divIcon({
          html: `
            <div style="
              position: relative;
              width: 32px;
              height: 32px;
              background-color: var(--accent-bronze);
              border: 2px solid var(--bg-off-white);
              border-radius: 50% 50% 50% 0;
              transform: rotate(-45deg);
              box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
              display: flex;
              align-items: center;
              justify-content: center;
            ">
              <div style="
                width: 12px;
                height: 12px;
                background-color: var(--bg-off-white);
                border-radius: 50%;
                transform: rotate(45deg);
              "></div>
            </div>
          `,
          className: 'custom-bronze-pin',
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -32]
        });

        mapMarker = L.marker([lat, lng], { icon: customBronzePin }).addTo(map);
      } else {
        // Move center and marker to new coordinates dynamically
        map.setView([lat, lng], 15);
        mapMarker.setLatLng([lat, lng]);
      }

      // Update popup content dynamically based on current address
      mapMarker.bindPopup(`
        <div style="font-family: var(--font-sans); padding: 8px; font-size: 0.8rem; color: var(--text-clay);">
          <strong style="font-family: var(--font-serif); font-size: 0.95rem; color: var(--accent-bronze); display: block; margin-bottom: 4px;">Atelier Macramés Oneida</strong>
          🏡 ${address}<br>
          <span style="font-size: 0.7rem; color: var(--text-muted); display: block; margin-top: 5px;">Visitas exclusivas sob agendamento.</span>
        </div>
      `);

    } catch (error) {
      console.error('Falha ao instanciar ou atualizar o mapa cartográfico Leaflet:', error);
      if (mapLoader) {
        mapLoader.querySelector('span').textContent = 'Erro ao carregar o mapa interativo.';
        mapLoader.querySelector('.spinner').style.display = 'none';
      }
    }
  };

  // ==========================================================================
  // 13. BOOTSTRAPPING ENGINE START
  // ==========================================================================
  initDynamicData();

});
