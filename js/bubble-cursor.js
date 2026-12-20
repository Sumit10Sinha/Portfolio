(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion.matches) return;

  // Disable on coarse pointer (touch-only mobile devices) for clean scrolling
  if (window.matchMedia('(pointer: coarse)').matches) return;

  class Particle {
    constructor(x, y) {
      this.initialLifeSpan = Math.floor(Math.random() * 60 + 60);
      this.lifeSpan = this.initialLifeSpan;
      this.velocity = {
        x: (Math.random() < 0.5 ? -1 : 1) * (Math.random() / 10),
        y: -0.4 + Math.random() * -1,
      };
      this.position = { x, y };
      this.baseDimension = 4.5;
    }

    update(context) {
      this.position.x += this.velocity.x;
      this.position.y += this.velocity.y;
      this.velocity.x += ((Math.random() < 0.5 ? -1 : 1) * 2) / 75;
      this.velocity.y -= Math.random() / 600;
      this.lifeSpan--;

      const progress = (this.initialLifeSpan - this.lifeSpan) / this.initialLifeSpan;
      const scale = 0.2 + progress;
      const alpha = Math.max(0, 1 - progress);

      context.save();
      context.globalAlpha = alpha;
      // Purple-tinted translucent bubble matching the dark purple-black theme
      context.fillStyle = 'rgba(216, 180, 254, 0.22)';
      context.strokeStyle = 'rgba(168, 85, 247, 0.75)';
      context.lineWidth = 1;
      context.beginPath();
      context.arc(
        this.position.x - (this.baseDimension / 2) * scale,
        this.position.y - this.baseDimension / 2,
        this.baseDimension * scale,
        0,
        2 * Math.PI
      );
      context.fill();
      context.stroke();
      context.closePath();
      context.restore();
    }
  }

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;

  const particles = [];
  let animationFrameId = null;

  canvas.style.position = 'fixed';
  canvas.style.top = '0px';
  canvas.style.left = '0px';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();

  const onMouseMove = (e) => {
    particles.push(new Particle(e.clientX, e.clientY));
  };

  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', resize);

  const loop = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update(context);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      if (particles[i].lifeSpan < 0) {
        particles.splice(i, 1);
      }
    }

    animationFrameId = requestAnimationFrame(loop);
  };

  loop();

  window.addEventListener('beforeunload', () => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('resize', resize);
    canvas.remove();
  });
})();