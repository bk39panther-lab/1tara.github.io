
  // ── Step navigation ──
  let currentStep = 1;
  const totalSteps = 5;

  function goStep(n) {
    document.getElementById('step-' + currentStep).classList.remove('active');
    document.querySelectorAll('.step-tab')[currentStep - 1].classList.remove('active');
    currentStep = n;
    document.getElementById('step-' + currentStep).classList.add('active');
    document.querySelectorAll('.step-tab')[currentStep - 1].classList.add('active');
    window.scrollTo({ top: document.querySelector('.form-card').offsetTop - 20, behavior: 'smooth' });
  }

  function submitForm() {
    alert('Thank you! Your application has been submitted to Tara Bonding Company.\n\nWe will contact you shortly at the phone number provided.\n\nFor immediate assistance, please call (404) 659-6016.');
  }

  // ── Signature pads ──
  const sigPads = {};

  function initSig(id) {
    const canvas = document.getElementById(id);
    const box = document.getElementById(id + '-box');
    if (!canvas) return;

    canvas.width = box.clientWidth || 400;
    canvas.height = box.clientHeight || 80;
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#0B1F3A';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    let drawing = false;
    let placeholder = box.querySelector('.sig-placeholder');

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      if (e.touches) {
        return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
      }
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    canvas.addEventListener('mousedown', e => {
      drawing = true;
      if (placeholder) { placeholder.style.display = 'none'; }
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });
    canvas.addEventListener('mousemove', e => {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    canvas.addEventListener('mouseup', () => { drawing = false; });
    canvas.addEventListener('mouseleave', () => { drawing = false; });

    canvas.addEventListener('touchstart', e => {
      e.preventDefault();
      drawing = true;
      if (placeholder) { placeholder.style.display = 'none'; }
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }, { passive: false });
    canvas.addEventListener('touchmove', e => {
      e.preventDefault();
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }, { passive: false });
    canvas.addEventListener('touchend', () => { drawing = false; });

    sigPads[id] = ctx;
  }

  function clearSig(id) {
    const canvas = document.getElementById(id);
    const box = document.getElementById(id + '-box');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const ph = box.querySelector('.sig-placeholder');
    if (ph) ph.style.display = '';
  }

  window.addEventListener('load', () => {
    ['sig1','sig2','sig3','sig4','sig5','sig6'].forEach(initSig);
  });
