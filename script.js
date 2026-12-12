// Crosby's Pexels — Interactivity, Animations, Multi-Photo Sliders, Category Galleries & Validation

document.addEventListener('DOMContentLoaded', () => {
  // 1. Top Scroll Progress Bar
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  });

  // 2. Mobile Hamburger Menu Toggle
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // 3. Scroll-Reveal & Animated Stats Counter
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if ('IntersectionObserver' in window && statNumbers.length) {
    const statObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.target);
          const suffix = el.dataset.suffix || '';
          const isFloat = String(target).includes('.');
          let current = 0;
          const steps = 40;
          const increment = target / steps;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
          }, 28);
          statObs.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    statNumbers.forEach((el) => statObs.observe(el));
  }

  // 4. Category Gallery Data & Multi-Photo Mosaic Renderer (gallery.html)
  const categoryData = {
    Weddings: {
      title: 'Royal Kenyan Weddings',
      desc: 'Full-day documentary wedding storytelling—ceremonies, bridal portraits, candid laughter, and evening receptions.',
      bookType: 'Wedding',
      photos: [
        { src: 'https://images.pexels.com/photos/2253870/pexels-photo-2253870.jpeg?auto=compress&cs=tinysrgb&w=1000', cap: 'Golden Hour Couple Portrait', span: 'tile-wide' },
        { src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Ceremony Celebration', span: 'tile-tall' },
        { src: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Bridal Glow & Details', span: '' },
        { src: 'https://images.pexels.com/photos/3872626/pexels-photo-3872626.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Joyful Reception Toast', span: '' },
        { src: 'https://images.pexels.com/photos/3352398/pexels-photo-3352398.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Traditional Attire & Elegance', span: 'tile-half' },
        { src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Evening First Dance', span: 'tile-half' }
      ]
    },
    Portraits: {
      title: 'Natural Light & Studio Portraits',
      desc: 'Expressive, warm-toned individual, couple, and lifestyle portraits tailored to bring out authentic character and rich skin tones.',
      bookType: 'Portrait',
      photos: [
        { src: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=1000', cap: 'Warm Golden Hour Smile', span: 'tile-tall' },
        { src: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Outdoor Lifestyle Frame', span: 'tile-wide' },
        { src: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Soft Daylight Close-Up', span: '' },
        { src: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Clean Studio Headshot', span: '' },
        { src: 'https://images.pexels.com/photos/1820919/pexels-photo-1820919.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Candid Street Portrait', span: 'tile-half' },
        { src: 'https://images.pexels.com/photos/3772510/pexels-photo-3772510.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Editorial Warmth', span: 'tile-half' }
      ]
    },
    Editorial: {
      title: 'Studio Fashion & Editorial',
      desc: 'High-contrast studio lighting, bold silhouettes, and lookbook photography for creatives, models, and Kenyan fashion brands.',
      bookType: 'Portrait',
      photos: [
        { src: 'https://images.pexels.com/photos/2773977/pexels-photo-2773977.jpeg?auto=compress&cs=tinysrgb&w=1000', cap: 'Studio Fashion Lookbook', span: 'tile-wide' },
        { src: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Sculpted Key Lighting', span: 'tile-tall' },
        { src: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Minimalist Monochrome Mood', span: '' },
        { src: 'https://images.pexels.com/photos/3775534/pexels-photo-3775534.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Bold Color Styling', span: '' },
        { src: 'https://images.pexels.com/photos/2896840/pexels-photo-2896840.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Urban Nairobi Runway', span: 'tile-half' },
        { src: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Beauty & Skin Tone Focus', span: 'tile-half' }
      ]
    },
    Graduations: {
      title: 'Graduation Milestones',
      desc: 'Celebrate years of hard work with crisp campus portraits, family group frames, and joyful candid celebration shots.',
      bookType: 'Graduation',
      photos: [
        { src: 'https://images.pexels.com/photos/7944064/pexels-photo-7944064.jpeg?auto=compress&cs=tinysrgb&w=1000', cap: 'Proud Graduate Portrait', span: 'tile-tall' },
        { src: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Caps in the Air', span: 'tile-wide' },
        { src: 'https://images.pexels.com/photos/7944238/pexels-photo-7944238.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Campus Celebration', span: '' },
        { src: 'https://images.pexels.com/photos/7944128/pexels-photo-7944128.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Friends & Classmates', span: '' },
        { src: 'https://images.pexels.com/photos/7942541/pexels-photo-7942541.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Family Pride Moment', span: 'tile-half' },
        { src: 'https://images.pexels.com/photos/7942464/pexels-photo-7942464.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Degree Achieved', span: 'tile-half' }
      ]
    },
    Corporate: {
      title: 'Corporate Summits & Brands',
      desc: 'Executive headshots, keynote coverage, panel discussions, and vibrant brand storytelling for organizations across Nairobi.',
      bookType: 'Corporate',
      photos: [
        { src: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1000', cap: 'Team Collaboration', span: 'tile-wide' },
        { src: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Strategy Session Coverage', span: 'tile-tall' },
        { src: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Leadership Workshop', span: '' },
        { src: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Executive Panel', span: '' },
        { src: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Partnership Signing', span: 'tile-half' },
        { src: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=900', cap: 'Brand Summit Highlights', span: 'tile-half' }
      ]
    }
  };

  // Fullscreen Photo Lightbox state
  const photoLightbox = document.getElementById('photoLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');
  let activePhotos = [];
  let activeLbIdx = 0;

  const openPhotoLightbox = (photos, idx) => {
    if (!photoLightbox || !lbImg) return;
    activePhotos = photos;
    activeLbIdx = idx;
    lbImg.src = activePhotos[activeLbIdx].src;
    if (lbCaption) lbCaption.textContent = activePhotos[activeLbIdx].cap || '';
    photoLightbox.classList.add('open');
  };

  const stepLightbox = (delta) => {
    if (!activePhotos.length) return;
    activeLbIdx = (activeLbIdx + delta + activePhotos.length) % activePhotos.length;
    lbImg.src = activePhotos[activeLbIdx].src;
    if (lbCaption) lbCaption.textContent = activePhotos[activeLbIdx].cap || '';
  };

  lbPrev?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(-1); });
  lbNext?.addEventListener('click', (e) => { e.stopPropagation(); stepLightbox(1); });
  lbClose?.addEventListener('click', () => photoLightbox?.classList.remove('open'));
  photoLightbox?.addEventListener('click', (e) => {
    if (e.target === photoLightbox) photoLightbox.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (photoLightbox?.classList.contains('open')) {
      if (e.key === 'Escape') photoLightbox.classList.remove('open');
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    }
  });

  // Switch between "All Categories" Bento Cards and Individual Category Multi-Photo Mosaic
  const allView = document.getElementById('allCategoriesView');
  const catView = document.getElementById('categoryPhotosView');
  const catTitleEl = document.getElementById('catViewTitle');
  const catDescEl = document.getElementById('catViewDesc');
  const catBookEl = document.getElementById('catViewBookBtn');
  const catGridEl = document.getElementById('catPhotoMosaic');
  const filterBtns = document.querySelectorAll('.filter-btn');

  const showCategory = (categoryName) => {
    filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === categoryName));

    if (categoryName === 'all' || !categoryData[categoryName]) {
      if (allView) allView.style.display = 'grid';
      if (catView) catView.classList.remove('active');
      return;
    }

    const data = categoryData[categoryName];
    if (allView) allView.style.display = 'none';
    if (catView) catView.classList.add('active');
    if (catTitleEl) catTitleEl.textContent = data.title;
    if (catDescEl) catDescEl.textContent = data.desc;
    if (catBookEl) catBookEl.href = `book.html?type=${encodeURIComponent(data.bookType)}`;

    if (catGridEl) {
      catGridEl.innerHTML = data.photos
        .map(
          (p, i) => `
          <div class="mosaic-tile ${p.span}" data-idx="${i}">
            <img src="${p.src}" alt="${p.cap}" loading="lazy" />
            <div class="mosaic-caption">${p.cap}</div>
          </div>`
        )
        .join('');

      catGridEl.querySelectorAll('.mosaic-tile').forEach((tile) => {
        tile.addEventListener('click', () => {
          openPhotoLightbox(data.photos, parseInt(tile.dataset.idx, 10));
        });
      });
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => showCategory(btn.dataset.filter));
  });

  // 5. Multi-Photo Hover Card Sliders (on All Categories & index.html)
  const modal = document.getElementById('categoryModal');
  const modalImg = document.getElementById('modalHeroImg');
  const modalCat = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalThumbs = document.getElementById('modalThumbs');
  const modalBookBtn = document.getElementById('modalBookBtn');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.gallery-card').forEach((card) => {
    const images = JSON.parse(card.dataset.images || '[]');
    if (!images.length) return;

    let currentIdx = 0;
    const imgEl = card.querySelector('.card-slider-img');
    const dotsWrap = card.querySelector('.card-dots');
    const prevBtn = card.querySelector('.card-nav-prev');
    const nextBtn = card.querySelector('.card-nav-next');

    if (dotsWrap && images.length > 1) {
      dotsWrap.innerHTML = images
        .map((_, idx) => `<span class="card-dot ${idx === 0 ? 'active' : ''}"></span>`)
        .join('');
    }

    const updateCardImage = (newIdx) => {
      currentIdx = (newIdx + images.length) % images.length;
      if (imgEl) {
        imgEl.style.opacity = '0.35';
        setTimeout(() => {
          imgEl.src = images[currentIdx];
          imgEl.style.opacity = '1';
        }, 120);
      }
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.card-dot').forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIdx);
        });
      }
    };

    prevBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      updateCardImage(currentIdx - 1);
    });

    nextBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      updateCardImage(currentIdx + 1);
    });

    // Clicking a card on gallery.html enters that category's full photo grid;
    // on index.html it opens the Category Detail Modal.
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      if (catView && categoryData[cat]) {
        showCategory(cat);
        catView.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (!modal) return;
      modalImg.src = images[currentIdx];
      modalCat.textContent = cat || '';
      modalTitle.textContent = card.dataset.title || '';
      modalDesc.textContent = card.dataset.desc || '';
      if (modalBookBtn) {
        const bookType = card.dataset.bookType || 'Portrait';
        modalBookBtn.href = `book.html?type=${encodeURIComponent(bookType)}`;
      }
      if (modalThumbs) {
        modalThumbs.innerHTML = images
          .map(
            (src, i) =>
              `<img src="${src}" alt="Preview ${i + 1}" class="${i === currentIdx ? 'active' : ''}" />`
          )
          .join('');
        modalThumbs.querySelectorAll('img').forEach((thumb) => {
          thumb.addEventListener('click', () => {
            modalImg.src = thumb.src;
            modalThumbs.querySelectorAll('img').forEach((t) => t.classList.remove('active'));
            thumb.classList.add('active');
          });
        });
      }
      modal.classList.add('open');
    });
  });

  if (modal) {
    modalClose?.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') modal.classList.remove('open');
    });
  }

  // Support deep links like gallery.html?cat=Weddings
  const params = new URLSearchParams(window.location.search);
  const preCat = params.get('cat');
  if (preCat && catView && categoryData[preCat]) {
    showCategory(preCat);
  }

  // 6. Interactive Package Preview (KES) & URL Pre-selection on book.html
  const packageDetails = {
    Basic: 'Basic (KES 15,000): 2-hour session, 25 edited high-res photos, private online gallery.',
    Standard: 'Standard (KES 35,000): 4-hour event coverage, 60 edited photos, 10 printed 5x7" photos + online gallery.',
    Premium: 'Premium (KES 65,000): Full-day coverage, 150+ edited photos, hardcover album + drone aerial shots.'
  };
  const previewBox = document.getElementById('packagePreview');
  const packageRadios = document.querySelectorAll('input[name="package"]');

  const updatePreview = (val) => {
    if (previewBox && packageDetails[val]) {
      previewBox.textContent = packageDetails[val];
    }
  };

  packageRadios.forEach((radio) => {
    radio.addEventListener('change', () => updatePreview(radio.value));
  });

  const prePkg = params.get('package');
  const preType = params.get('type');
  if (prePkg) {
    const radio = document.querySelector(`input[name="package"][value="${prePkg}"]`);
    if (radio) {
      radio.checked = true;
      updatePreview(prePkg);
    }
  }
  if (preType) {
    const select = document.getElementById('event_type');
    if (select) select.value = preType;
  }

  // 7. Booking Form Client-Side Validation
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    const dateInput = document.getElementById('event_date');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }

    bookingForm.addEventListener('submit', (e) => {
      let valid = true;

      const setError = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
      };

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const eventDate = document.getElementById('event_date').value;
      const eventType = document.getElementById('event_type').value;
      const pkg = document.querySelector('input[name="package"]:checked');

      setError('nameError', '');
      setError('emailError', '');
      setError('phoneError', '');
      setError('dateError', '');
      setError('typeError', '');
      setError('packageError', '');

      if (name.length < 2) {
        setError('nameError', 'Please enter your full name (at least 2 characters).');
        valid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError('emailError', 'Please enter a valid email address.');
        valid = false;
      }

      const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
      if (!phoneRegex.test(phone)) {
        setError('phoneError', 'Please enter a valid phone number (7–15 digits).');
        valid = false;
      }

      if (!eventDate) {
        setError('dateError', 'Please select an event date.');
        valid = false;
      }

      if (!eventType) {
        setError('typeError', 'Please choose an event type.');
        valid = false;
      }

      if (!pkg) {
        setError('packageError', 'Please select a photography package.');
        valid = false;
      }

      if (!valid) {
        e.preventDefault();
      }
    });
  }
});
