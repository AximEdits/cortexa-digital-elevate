import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
}

const FlowFieldAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationIdRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check for reduced motion preference
    const shouldAnimate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!shouldAnimate) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
    };

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 15 : 25;

    // Initialize particles
    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.clientWidth,
          y: Math.random() * canvas.clientHeight,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.3 + 0.1,
          life: 0,
          maxLife: Math.random() * 200 + 100
        });
      }
    };

    const flowField = (x: number, y: number, time: number) => {
      const centerX = canvas.clientWidth / 2;
      const centerY = canvas.clientHeight / 2;
      const angle = Math.atan2(centerY - y, centerX - x) + Math.sin(time * 0.001 + x * 0.01) * 0.5;
      const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
      const force = Math.max(0, 1 - distance / (canvas.clientWidth * 0.7));
      return {
        x: Math.cos(angle) * force * 0.2,
        y: Math.sin(angle) * force * 0.2
      };
    };

    const animate = (currentTime: number) => {
      timeRef.current = currentTime;
      
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      
      particlesRef.current.forEach((particle, index) => {
        // Apply flow field
        const field = flowField(particle.x, particle.y, currentTime);
        particle.vx += field.x * 0.1;
        particle.vy += field.y * 0.1;
        
        // Add some randomness
        particle.vx += (Math.random() - 0.5) * 0.02;
        particle.vy += (Math.random() - 0.5) * 0.02;
        
        // Apply velocity damping
        particle.vx *= 0.99;
        particle.vy *= 0.99;
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Update life
        particle.life++;
        
        // Fade in/out based on life
        let alpha = particle.opacity;
        if (particle.life < 20) {
          alpha *= particle.life / 20;
        } else if (particle.life > particle.maxLife - 20) {
          alpha *= (particle.maxLife - particle.life) / 20;
        }
        
        // Reduce opacity in text area (center of screen)
        const centerX = canvas.clientWidth / 2;
        const centerY = canvas.clientHeight / 2;
        const distanceFromCenter = Math.sqrt(
          (particle.x - centerX) ** 2 + (particle.y - centerY) ** 2
        );
        const textZoneRadius = Math.min(canvas.clientWidth, canvas.clientHeight) * 0.4;
        if (distanceFromCenter < textZoneRadius) {
          const textZoneFactor = distanceFromCenter / textZoneRadius;
          alpha *= Math.max(0.15, textZoneFactor);
        }
        
        // Draw particle
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'hsl(215, 10%, 60%)';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        
        // Reset particle if it's dead or out of bounds
        if (particle.life >= particle.maxLife || 
            particle.x < -50 || particle.x > canvas.clientWidth + 50 ||
            particle.y < -50 || particle.y > canvas.clientHeight + 50) {
          particlesRef.current[index] = {
            x: Math.random() * canvas.clientWidth,
            y: Math.random() * canvas.clientHeight,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            size: Math.random() * 2 + 0.5,
            opacity: Math.random() * 0.3 + 0.1,
            life: 0,
            maxLife: Math.random() * 200 + 100
          };
        }
      });
      
      animationIdRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initParticles();
    animate(0);

    const handleResize = () => {
      resizeCanvas();
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{
        opacity: 0.6,
        mixBlendMode: 'multiply'
      }}
    />
  );
};

export default FlowFieldAnimation;