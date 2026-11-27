/* ============================================================
   Muqadas Niaz — Portfolio JavaScript / jQuery
   ============================================================ */

/* ==================================================
   0. PRELOADER — fade out after page load
   ================================================== */
$(window).on('load', function () {
  setTimeout(function () {
    $('#preloader').addClass('fade-out');
    setTimeout(function () {
      $('#preloader').remove();
    }, 700);
  }, 1800);
});

$(document).ready(function () {

  /* ==================================================
     1. NAVBAR — scroll shrink + active link highlight
     ================================================== */
  function handleNavbarScroll() {
    if ($(window).scrollTop() > 60) {
      $('#navbar').addClass('scrolled');
    } else {
      $('#navbar').removeClass('scrolled');
    }
    updateActiveNavLink();
  }

  function updateActiveNavLink() {
    const scrollY = $(window).scrollTop() + 90;
    $('section[id]').each(function () {
      const top    = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id     = $(this).attr('id');
      if (scrollY >= top && scrollY < bottom) {
        $('.navbar-nav .nav-link').removeClass('active-link');
        $('.navbar-nav .nav-link[href="#' + id + '"]').addClass('active-link');
      }
    });
  }

  $(window).on('scroll', handleNavbarScroll);
  handleNavbarScroll(); // run on load

  /* ==================================================
     2. SMOOTH SCROLL (Bootstrap collapse on mobile)
     ================================================== */
  $(document).on('click', 'a[href^="#"]', function (e) {
    const href   = $(this).attr('href');
    const target = $(href);
    if (target.length) {
      e.preventDefault();
      const offset = target.offset().top - 72;
      $('html, body').animate({ scrollTop: offset }, 580, 'swing');
      // Close Bootstrap mobile menu
      const navCollapse = document.getElementById('navbarNav');
      if (navCollapse && navCollapse.classList.contains('show')) {
        $(navCollapse).collapse('hide');
      }
    }
  });

  /* ==================================================
     3. TYPING EFFECT — hero roles
     ================================================== */
  const roles     = ['Web Developer', 'Graphic Designer', 'PHP & MySQL Developer', 'Frontend Developer', 'UI Designer'];
  let   rIdx      = 0;
  let   cIdx      = 0;
  let   deleting  = false;
  const $typedEl  = $('#typed-text');

  function typeLoop() {
    const currentRole = roles[rIdx];
    if (deleting) {
      $typedEl.text(currentRole.substring(0, cIdx - 1));
      cIdx--;
    } else {
      $typedEl.text(currentRole.substring(0, cIdx + 1));
      cIdx++;
    }

    let delay = deleting ? 55 : 95;

    if (!deleting && cIdx === currentRole.length) {
      delay    = 1800;
      deleting = true;
    } else if (deleting && cIdx === 0) {
      deleting = false;
      rIdx     = (rIdx + 1) % roles.length;
      delay    = 350;
    }

    setTimeout(typeLoop, delay);
  }

  if ($('#typed-text').length) {
    setTimeout(typeLoop, 800);
  }

  /* ==================================================
     4. SCROLL REVEAL — IntersectionObserver
     ================================================== */
  const revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once revealed, stop observing (performance)
        revealObs.unobserve(entry.target);
      }
    });
  }, {
    threshold:  0.10,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function (el) {
    revealObs.observe(el);
  });

  /* ==================================================
     5. STAT COUNTER ANIMATION
     ================================================== */
  const counterObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-target')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const prefix = el.getAttribute('data-prefix') || '';
        let   count  = 0;
        const dur    = 1400;
        const step   = target / (dur / 16);

        if ($(el).hasClass('counted')) return;
        $(el).addClass('counted');

        const timer = setInterval(function () {
          count += step;
          if (count >= target) {
            count = target;
            clearInterval(timer);
          }
          el.textContent = prefix + Math.floor(count) + suffix;
        }, 16);

        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-num[data-target]').forEach(function (el) {
    counterObs.observe(el);
  });

  /* ==================================================
     6. PROJECT FILTER
     ================================================== */
  $(document).on('click', '.filter-btn', function () {
    const filter = $(this).data('filter');

    // Update active button
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    // Show/hide project items
    const $items = $('.project-item');
    if (filter === 'all') {
      $items.each(function (i) {
        const $item = $(this);
        setTimeout(function () {
          $item.css({ opacity: 0, transform: 'translateY(20px)' });
          $item.show();
          setTimeout(function () {
            $item.css({ opacity: 1, transform: 'translateY(0)', transition: 'all 0.4s ease' });
          }, 30);
        }, i * 60);
      });
    } else {
      $items.each(function (i) {
        const $item = $(this);
        const cat   = $item.data('category');
        // 'ecommerce' is also treated as 'backend' for the backend filter
        const match = cat === filter
                   || (filter === 'backend'   && cat === 'backend')
                   || (filter === 'frontend'  && cat === 'frontend')
                   || (filter === 'ecommerce' && cat === 'ecommerce');
        if (match) {
          setTimeout(function () {
            $item.css({ opacity: 0, transform: 'translateY(20px)' });
            $item.show();
            setTimeout(function () {
              $item.css({ opacity: 1, transform: 'translateY(0)', transition: 'all 0.4s ease' });
            }, 30);
          }, i * 60);
        } else {
          $item.css({ opacity: 0, transition: 'all 0.3s ease' });
          setTimeout(function () { $item.hide(); }, 300);
        }
      });
    }
  });

  /* ==================================================
     6.5 MOBILE TAP-TO-REVEAL FOR PROJECT CARDS
     ================================================== */
  $(document).on('click', '.project-card, .client-web-card', function (e) {
    // If clicking a link or button directly, allow normal action
    if ($(e.target).closest('a, button').length) {
      return;
    }
    // On touch/mobile devices or clicks on card body, toggle active-tap state
    if (window.innerWidth <= 991 || ('ontouchstart' in window)) {
      const $card = $(this);
      const isAlreadyActive = $card.hasClass('active-tap');
      $('.project-card, .design-card, .client-web-card').removeClass('active-tap');
      if (!isAlreadyActive) {
        $card.addClass('active-tap');
      }
    }
  });

  // Tap outside to close active cards
  $(document).on('click', function (e) {
    if (!$(e.target).closest('.project-card, .design-card, .client-web-card').length) {
      $('.project-card, .design-card, .client-web-card').removeClass('active-tap');
    }
  });

  /* ==================================================
     7. LIGHTBOX — Graphic Design gallery
     ================================================== */
  $(document).on('click', '.design-card', function (e) {
    // If mobile and card not yet active, tap first to reveal details
    if (window.innerWidth <= 991 && !$(this).hasClass('active-tap') && !$(e.target).closest('.proj-btn').length) {
      $('.project-card, .design-card').removeClass('active-tap');
      $(this).addClass('active-tap');
      return;
    }

    const $img = $(this).find('img');
    if (!$img.length) return;
    const src   = $img.attr('src');
    const title = $(this).find('.design-title').text();
    const cat   = $(this).find('.design-cat-tag').text();

    $('#lb-img').attr('src', src).attr('alt', title);
    $('#lb-title').text(title);
    $('#lb-cat').text(cat);
    $('#lightbox').addClass('open');
    $('body').css('overflow', 'hidden');
  });

  // Close lightbox
  function closeLightbox() {
    $('#lightbox').removeClass('open');
    $('body').css('overflow', '');
    // Clear src after transition to avoid flash
    setTimeout(function () {
      if (!$('#lightbox').hasClass('open')) {
        $('#lb-img').attr('src', '');
      }
    }, 350);
  }

  $('#lb-close').on('click', closeLightbox);
  $('#lightbox').on('click', function (e) {
    if ($(e.target).is('#lightbox')) { closeLightbox(); }
  });
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') { closeLightbox(); }
  });

  /* ==================================================
     8. CONTACT FORM — frontend validation & feedback
     ================================================== */
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();

    const name    = $('#cf-name').val().trim();
    const email   = $('#cf-email').val().trim();
    const subject = $('#cf-subject').val().trim();
    const message = $('#cf-message').val().trim();

    // Simple validation
    if (!name || !email || !subject || !message) {
      showFormMsg('Please fill in all fields.', 'error');
      return;
    }
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(email)) {
      showFormMsg('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate send (no backend)
    const $btn = $('#cf-submit');
    $btn.html('<i class="fas fa-spinner fa-spin me-2"></i>Sending…').prop('disabled', true);

    setTimeout(function () {
      $btn.html('<i class="fas fa-check me-2"></i>Message Sent!')
          .css('background', '#22c55e')
          .prop('disabled', false);
      showFormMsg('Thank you, ' + name + '! Your message has been received. I\'ll get back to you shortly.', 'success');
      $('#contact-form')[0].reset();

      setTimeout(function () {
        $btn.html('<i class="fas fa-paper-plane me-2"></i>Send Message').css('background', '');
        $('#form-feedback').fadeOut();
      }, 5000);
    }, 1400);
  });

  function showFormMsg(msg, type) {
    const $fb = $('#form-feedback');
    $fb.removeClass('msg-success msg-error')
       .addClass(type === 'success' ? 'msg-success' : 'msg-error')
       .text(msg)
       .fadeIn(300);
  }

  /* ==================================================
     9. MOBILE MENU — close on link click
     ================================================== */
  $('.navbar-nav .nav-link').on('click', function () {
    const collapse = document.getElementById('navbarNav');
    if (collapse && collapse.classList.contains('show')) {
      $(collapse).collapse('hide');
    }
  });

  /* ==================================================
     10. BACK-TO-TOP (optional enhancement)
     ================================================== */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 400) {
      $('#back-to-top').fadeIn(300);
    } else {
      $('#back-to-top').fadeOut(300);
    }
  });
  $('#back-to-top').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

});
