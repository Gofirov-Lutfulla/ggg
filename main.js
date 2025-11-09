  // Advanced Cursor Animation
  const cursor = document.querySelector('.cursor');
  const cursorInner = document.querySelector('.cursor-inner');
  
  // Mouse move event
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorInner.style.left = e.clientX + 'px';
    cursorInner.style.top = e.clientY + 'px';
  });
  
  // Click effect
  document.addEventListener('mousedown', () => {
    cursor.classList.add('click');
    cursorInner.classList.add('click');
  });
  
  document.addEventListener('mouseup', () => {
    cursor.classList.remove('click');
    cursorInner.classList.remove('click');
  });
  
  // Hover effects for different elements
  const hoverElements = document.querySelectorAll('a, button, [data-cursor-hover]');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (el.classList.contains('button-play') || el.tagName === 'BUTTON') {
        cursor.classList.add('hover');
      } else if (el.classList.contains('header-text') || el.classList.contains('header-text-selected')) {
        cursor.classList.add('hover-text');
      } else {
        cursor.classList.add('hover');
      }
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      cursor.classList.remove('hover-text');
    });
  });
  
  // Special effect for logo
  const logo = document.querySelector('.logo-link');
  if (logo) {
    logo.addEventListener('mouseenter', () => {
      cursor.classList.add('pulse');
    });
    
    logo.addEventListener('mouseleave', () => {
      cursor.classList.remove('pulse');
    });
  }
  
  // Add slight delay to cursor inner for smoother effect
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  const animateCursor = () => {
    // Outer cursor follows instantly
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
    
    // Inner cursor follows with slight delay
    cursorX += (mouseX - cursorX) / 8;
    cursorY += (mouseY - cursorY) / 8;
    cursorInner.style.left = cursorX + 'px';
    cursorInner.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
  };
  
  animateCursor();
  
  // Add ripple effect when clicking
  document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'cursor-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.body.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 1000);
  });