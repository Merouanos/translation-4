
    // Scroll-reveal
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Active nav highlight on scroll
    document.querySelectorAll('section[id]').forEach(section =>
      new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          document.querySelectorAll('.nav-link').forEach(l => l.style.color = '');
          const a = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
          if (a) a.style.color = 'var(--color-ink)';
        });
      }, { rootMargin: '-40% 0px -50% 0px' }).observe(section)
    );