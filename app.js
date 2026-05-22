/* ==========================================================================
   ATELIER MACRAMÉS ONEIDA - INTERACTIVE APPLICATION CODE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. GLOBAL ELEMENT REFS & SETUP
  // ==========================================================================
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  
  // Mobile menu elements
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNavOverlay = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // ==========================================================================
  // 2. HEADER SCROLL & ACTIVE NAV HIGHLIGHT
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
  // 3. RESPONSIVE MOBILE NAVIGATION MENU
  // ==========================================================================
  const toggleMobileMenu = () => {
    const isOpen = mobileNavOverlay.classList.contains('open');
    if (isOpen) {
      // Close Menu
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileNavOverlay.classList.remove('open');
      mobileNavOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = ''; // restore scroll
    } else {
      // Open Menu
      mobileToggle.classList.add('active');
      mobileToggle.setAttribute('aria-expanded', 'true');
      mobileNavOverlay.classList.add('open');
      mobileNavOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // trap body scroll
    }
  };

  mobileToggle.addEventListener('click', toggleMobileMenu);
  
  // Close menu when clicking link overlay
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNavOverlay.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // Close menu on resize if desktop size reached
  window.addEventListener('resize', () => {
    if (window.innerWidth > 991 && mobileNavOverlay.classList.contains('open')) {
      toggleMobileMenu();
    }
  });

  // ==========================================================================
  // 4. SCROLL REVEAL EFFECT (ANIMATED ENTRANCE)
  // ==========================================================================
  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px', // trigger slightly before entering view
    threshold: 0.1
  };

  const revealObserverCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // trigger animation once
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealObserverCallback, revealObserverOptions);
  const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
  elementsToAnimate.forEach(el => revealObserver.observe(el));

  // ==========================================================================
  // 5. DYNAMIC CATEGORY FILTERING (COLLECTIONS GRID)
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const productGrid = document.getElementById('product-grid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Set active button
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
        productCards.forEach(card => {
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
  // 6. DETAIL POPUP DIALOG WITH TEXTURE ZOOM PANNING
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
    const id = card.getAttribute('data-id');
    const name = card.getAttribute('data-name');
    const categoryName = card.querySelector('.product-cat').textContent;
    const priceStr = card.querySelector('.product-price').textContent;
    const desc = card.getAttribute('data-desc');
    const imgSrc = card.getAttribute('data-img');

    // Populate data
    modalImg.src = imgSrc;
    modalImg.alt = `Trama aproximada da textura de ${name}`;
    modalTitle.textContent = name;
    modalCat.textContent = categoryName;
    modalPrice.textContent = priceStr;
    modalDesc.textContent = desc;
    
    // Set customized CTA leading directly to quote form with pre-filled type
    modalCtaBtn.href = `#personalizado`;
    modalCtaBtn.addEventListener('click', () => {
      const typeSelect = document.getElementById('piece-type');
      let typeVal = 'painel';
      if (categoryName.toLowerCase().includes('suporte')) typeVal = 'suporte';
      if (categoryName.toLowerCase().includes('luminária') || categoryName.toLowerCase().includes('luminaria')) typeVal = 'luminaria';
      
      typeSelect.value = typeVal;
      // Trigger dynamic calculations updates
      typeSelect.dispatchEvent(new Event('change'));
      
      modal.close();
    });

    // Reset zoom styles on image reload
    modalImg.style.transform = 'scale(1)';
    modalImg.style.transformOrigin = 'center center';

    // Show native modal
    modal.showModal();
  };

  // Attach click listener to gallery buttons
  productCards.forEach(card => {
    const viewBtn = card.querySelector('.view-details-btn');
    // Clicking anywhere on image overlay or button opens details
    viewBtn.addEventListener('click', () => openProductDetails(card));
  });

  // Close handler
  const closeModalDetails = () => {
    modal.close();
  };
  modalCloseBtn.addEventListener('click', closeModalDetails);

  // --- Accessibility dialog dismiss fallback for Safari / older browser (Light dismissal) ---
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    modal.addEventListener('click', (event) => {
      // Backdrop clicked target will equal dialog itself (the content box wrapper is target !== dialog)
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

  // --- Extreme Luxury Texture Magnifier (Zoom and Track) ---
  zoomViewport.addEventListener('mousemove', (e) => {
    const rect = zoomViewport.getBoundingClientRect();
    
    // Calculate mouse position ratio relative to container bounds (percentage: 0 - 100%)
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Apply panning translate transformations
    modalImg.style.transformOrigin = `${x}% ${y}%`;
    modalImg.style.transform = 'scale(2.2)'; // 2.2x macro zoom
  });

  zoomViewport.addEventListener('mouseleave', () => {
    // Reset back to center and standard boundaries
    modalImg.style.transformOrigin = 'center center';
    modalImg.style.transform = 'scale(1)';
  });

  // ==========================================================================
  // 7. INTELLIGENT CUSTOM PIECE BUDGET CALCULATOR
  // ==========================================================================
  const customForm = document.getElementById('custom-quote-form');
  const typeSelect = document.getElementById('piece-type');
  const widthSlider = document.getElementById('piece-width');
  const heightSlider = document.getElementById('piece-height');
  
  const widthValDisplay = document.getElementById('width-val');
  const heightValDisplay = document.getElementById('height-val');
  const budgetTickerValue = document.getElementById('estimated-price');
  
  // Custom Weave Preview DOM Elements
  const previewWeave = document.getElementById('preview-weave');
  const previewFringe = document.getElementById('preview-fringe');
  const previewPole = document.getElementById('preview-pole');

  // Math-based quote computation mapping
  const calculateEstimatedQuote = () => {
    const type = typeSelect.value || 'painel';
    const width = parseFloat(widthSlider.value);
    const height = parseFloat(heightSlider.value);
    
    // Update labels text
    widthValDisplay.textContent = width;
    heightValDisplay.textContent = height;

    // Apply scaling factor variables directly to visual mock drawing container
    const widthFactor = width / 120; // normal center 120cm
    const heightFactor = height / 140; // normal center 140cm
    
    document.documentElement.style.setProperty('--preview-width-scale', widthFactor);
    document.documentElement.style.setProperty('--preview-height-scale', heightFactor);

    // Compute surface area in cm^2
    const area = width * height;
    
    let baseCost = 250;
    let costPerCm2 = 0.05;

    switch (type) {
      case 'painel':
        baseCost = 350;
        costPerCm2 = 0.045; // high detail area scaling
        previewWeave.style.background = `
          repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(230, 218, 201, 0.9) 4px, rgba(230, 218, 201, 0.9) 8px),
          repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(179, 139, 77, 0.08) 15px, rgba(179, 139, 77, 0.08) 30px)
        `;
        previewFringe.style.height = `calc(45px * var(--preview-height-scale))`;
        break;
      case 'suporte':
        baseCost = 130;
        costPerCm2 = 0.025; // lighter yarn ropes
        previewWeave.style.background = `
          repeating-linear-gradient(90deg, transparent, transparent 12px, rgba(220, 205, 185, 0.95) 12px, rgba(220, 205, 185, 0.95) 16px)
        `;
        previewFringe.style.height = `calc(70px * var(--preview-height-scale))`;
        break;
      case 'luminaria':
        baseCost = 290;
        costPerCm2 = 0.055; // high complexity structures
        previewWeave.style.background = `
          radial-gradient(circle, rgba(179, 139, 77, 0.1) 20%, transparent 60%),
          repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(230, 218, 201, 0.85) 8px, rgba(230, 218, 201, 0.85) 12px)
        `;
        previewFringe.style.height = `calc(30px * var(--preview-height-scale))`;
        break;
      case 'outros':
      default:
        baseCost = 250;
        costPerCm2 = 0.04;
        previewWeave.style.background = `
          repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(230, 218, 201, 0.9) 6px, rgba(230, 218, 201, 0.9) 10px)
        `;
        previewFringe.style.height = `calc(50px * var(--preview-height-scale))`;
    }

    // Formula: Total = Area * CostPerCm2 + BaseCost
    const computedPrice = (area * costPerCm2) + baseCost;
    
    // Convert to elegant range brackets
    const minVal = Math.round((computedPrice * 0.9) / 10) * 10;
    const maxVal = Math.round((computedPrice * 1.1) / 10) * 10;

    // Display localized currency strings
    budgetTickerValue.textContent = `R$ ${minVal} - R$ ${maxVal}`;
  };

  // Register range and select listeners
  typeSelect.addEventListener('change', calculateEstimatedQuote);
  widthSlider.addEventListener('input', calculateEstimatedQuote);
  heightSlider.addEventListener('input', calculateEstimatedQuote);
  
  // Set default initial calculation states
  calculateEstimatedQuote();

  // ==========================================================================
  // 8. FILE UPLOAD HANDLER & DRAG-AND-DROP PREVIEWS
  // ==========================================================================
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('inspiration-img');
  const dropZonePrompt = document.getElementById('drop-zone-prompt');
  const dropZonePreview = document.getElementById('drop-zone-preview');
  const previewThumbnailImg = document.getElementById('preview-thumbnail-img');
  const previewFileName = document.getElementById('preview-file-name');
  const removePreviewBtn = document.getElementById('remove-preview-btn');

  // Highlight dropzone on hover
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

  // Handle dropped file
  dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    
    if (files.length > 0) {
      fileInput.files = files; // link uploader
      handleUploadedFile(files[0]);
    }
  });

  // Handle selected file via dialogue click
  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleUploadedFile(e.target.files[0]);
    }
  });

  const handleUploadedFile = (file) => {
    // Basic format checks
    if (!file.type.startsWith('image/')) {
      alert('Por favor, envie apenas arquivos de imagem.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB Limit
      alert('O limite de upload da imagem é de 5MB.');
      return;
    }

    // Display File Details & Thumbnail Preview
    const reader = new FileReader();
    reader.onload = (e) => {
      previewThumbnailImg.src = e.target.result;
      previewFileName.textContent = file.name;
      
      // Toggle visibility
      dropZonePrompt.style.display = 'none';
      dropZonePreview.style.display = 'flex';
    };
    reader.readAsDataURL(file);
  };

  // Remove uploaded inspire image preview
  removePreviewBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    fileInput.value = ''; // wipe file ref
    
    // Toggle view back to uploader prompt
    dropZonePreview.style.display = 'none';
    dropZonePrompt.style.display = 'block';
  });

  // ==========================================================================
  // 9. FORM VALIDATIONS & PREMIUM SUBMISSION SIMULATIONS
  // ==========================================================================
  
  // Custom Validation Logic helper
  const validateField = (input, errorSpan) => {
    let isValid = true;
    
    if (input.required && !input.value.trim()) {
      isValid = false;
    } else if (input.type === 'email' && input.value) {
      // Regex check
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

  // --- Quote Estimate Form Submit ---
  const quoteName = document.getElementById('quote-name');
  const quoteEmail = document.getElementById('quote-email');
  const errPieceType = document.getElementById('err-piece-type');
  const errQuoteName = document.getElementById('err-quote-name');
  const errQuoteEmail = document.getElementById('err-quote-email');
  
  const quoteSuccessCard = document.getElementById('quote-success-card');
  const resetQuoteBtn = document.getElementById('reset-quote-btn');

  customForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Run full form validation sweeps
    const isTypeValid = validateField(typeSelect, errPieceType);
    const isNameValid = validateField(quoteName, errQuoteName);
    const isEmailValid = validateField(quoteEmail, errQuoteEmail);

    if (isTypeValid && isNameValid && isEmailValid) {
      // Toggle button submission loading visual micro-interactions
      const submitBtn = document.getElementById('quote-submit-btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnSpinner = submitBtn.querySelector('.btn-spinner');

      submitBtn.disabled = true;
      btnText.textContent = 'Enviando Projeto...';
      btnSpinner.style.display = 'inline-block';

      // Simulate API post lag
      setTimeout(() => {
        // Reset inputs
        customForm.reset();
        fileInput.value = '';
        dropZonePreview.style.display = 'none';
        dropZonePrompt.style.display = 'block';
        calculateEstimatedQuote();

        // Restore button state
        submitBtn.disabled = false;
        btnText.textContent = 'Enviar Pedido de Orçamento';
        btnSpinner.style.display = 'none';

        // Animate visibility toggle to success card
        customForm.style.display = 'none';
        quoteSuccessCard.style.display = 'block';
      }, 1800);
    }
  });

  // Re-simulate quote button
  resetQuoteBtn.addEventListener('click', () => {
    quoteSuccessCard.style.display = 'none';
    customForm.style.display = 'flex';
  });

  // --- Direct Contact Form Submit ---
  const contactForm = document.getElementById('contact-direct-form');
  const contactName = document.getElementById('contact-name');
  const contactEmail = document.getElementById('contact-email');
  const contactMsg = document.getElementById('contact-message');
  
  const errContactName = document.getElementById('err-contact-name');
  const errContactEmail = document.getElementById('err-contact-email');
  const errContactMsg = document.getElementById('err-contact-message');
  
  const contactSuccessCard = document.getElementById('contact-success-card');
  const resetContactBtn = document.getElementById('reset-contact-btn');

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
        contactSuccessCard.style.display = 'block';
      }, 1500);
    }
  });

  resetContactBtn.addEventListener('click', () => {
    contactSuccessCard.style.display = 'none';
    contactForm.style.display = 'flex';
  });

  // Attach immediate input validation triggers to fields
  const fieldValidationMappings = [
    { input: typeSelect, err: errPieceType },
    { input: quoteName, err: errQuoteName },
    { input: quoteEmail, err: errQuoteEmail },
    { input: contactName, err: errContactName },
    { input: contactEmail, err: errContactEmail },
    { input: contactMsg, err: errContactMsg }
  ];

  fieldValidationMappings.forEach(mapping => {
    mapping.input.addEventListener('input', () => validateField(mapping.input, mapping.err));
    mapping.input.addEventListener('blur', () => validateField(mapping.input, mapping.err));
  });

  // ==========================================================================
  // 10. LUXURY DYNAMIC HUE-FILTERED CARTOGRAPHIC MAP INTEGRATION (LEAFLET)
  // ==========================================================================
  const mapContainer = document.getElementById('atelier-map');
  const mapLoader = document.getElementById('map-loader');

  // Let's create an elegant styled map centered on Vila Madalena, SP (-23.5539, -46.6890)
  try {
    const lat = -23.5539;
    const lng = -46.6890;

    // Initialize map frame (disable zooming with mouse scroll wheel for smooth scrolling)
    const map = L.map('atelier-map', {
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
          <!-- inner white circular core pin -->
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
      iconAnchor: [16, 32], // align point perfectly
      popupAnchor: [0, -32]
    });

    // Add marker and popup
    const marker = L.marker([lat, lng], { icon: customBronzePin }).addTo(map);
    
    marker.bindPopup(`
      <div style="font-family: var(--font-sans); padding: 8px; font-size: 0.8rem; color: var(--text-clay);">
        <strong style="font-family: var(--font-serif); font-size: 0.95rem; color: var(--accent-bronze); display: block; margin-bottom: 4px;">Atelier Macramés Oneida</strong>
        🏡 Rua das Rendas Orgânicas, 142<br>
        Vila Madalena - São Paulo<br>
        <span style="font-size: 0.7rem; color: var(--text-muted); display: block; margin-top: 5px;">Visitas exclusivas sob agendamento.</span>
      </div>
    `);

  } catch (error) {
    console.error('Falha ao instanciar o mapa cartográfico Leaflet:', error);
    // Simple mock container if offline
    if (mapLoader) {
      mapLoader.querySelector('span').textContent = 'Erro ao carregar o mapa interativo. O Atelier continua situado na Vila Madalena, SP.';
      mapLoader.querySelector('.spinner').style.display = 'none';
    }
  }

});
