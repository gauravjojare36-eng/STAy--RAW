
import React, { useEffect, useRef } from 'react';

interface FireworksProps {
    onComplete: () => void;
}

const Fireworks: React.FC<FireworksProps> = ({ onComplete }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles: Particle[] = [];
        const fireworks: Firework[] = [];

        class Particle {
            x: number;
            y: number;
            sx: number;
            sy: number;
            size: number;
            life: number;
            constructor(x: number, y: number, sx: number, sy: number) {
                this.x = x;
                this.y = y;
                this.sx = sx;
                this.sy = sy;
                this.size = Math.random() * 2 + 1;
                this.life = 100;
            }
            update() {
                this.x += this.sx;
                this.y += this.sy;
                this.sy += 0.05; // gravity
                this.life -= 1;
            }
            draw() {
                if(!ctx) return;
                // Hue range 45-60 for gold/yellow tones
                ctx.fillStyle = `hsla(${Math.random() * 15 + 45}, 100%, 50%, ${this.life / 100})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        class Firework {
            x: number;
            y: number;
            tx: number;
            ty: number;
            constructor() {
                this.x = canvas.width / 2;
                this.y = canvas.height;
                this.tx = Math.random() * canvas.width;
                this.ty = Math.random() * canvas.height / 2;
            }
            update() {
                if (this.y > this.ty) {
                    this.y -= 3;
                } else {
                    this.explode();
                    return false;
                }
                return true;
            }
            explode() {
                for (let i = 0; i < 50; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const speed = Math.random() * 4;
                    particles.push(new Particle(this.x, this.y, Math.cos(angle) * speed, Math.sin(angle) * speed));
                }
            }
        }
        
        const createFirework = () => {
            if (fireworks.length < 5) {
                 fireworks.push(new Firework());
            }
        };

        const intervalId = setInterval(createFirework, 400);

        let animationFrameId: number;
        const animate = () => {
            if(!ctx) return;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
                p.update();
                p.draw();
                if (p.life <= 0) particles.splice(i, 1);
            });
            
            fireworks.forEach((f, i) => {
                if(!f.update()) fireworks.splice(i, 1);
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        const timeoutId = setTimeout(() => {
            onComplete();
        }, 2500);

        return () => {
            cancelAnimationFrame(animationFrameId);
            clearTimeout(timeoutId);
            clearInterval(intervalId);
        };
    }, [onComplete]);

    return (
        <div className="fixed inset-0 bg-black z-[9999]">
            <canvas ref={canvasRef} />
        </div>
    );
};

export default Fireworks;
