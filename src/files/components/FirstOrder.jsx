import React, { useEffect, useRef, useState } from "react";
import "../style/FirstOrder.css";
import firstOrderPizza from "../images/first-order-pizza.png";

const FirstOrder = () => {
    const canvasRef = useRef(null);
    const sectionRef = useRef(null);
    const ballRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);
    const physicsRef = useRef({
        position: { x: 0, y: 0 },
        velocity: { x: 0, y: 0 },
        isAnimating: false,
        lastScrollY: window.scrollY
    });


    const animateBall = () => {
        if (!isVisible || !ballRef.current) {
            physicsRef.current.isAnimating = false;
            return;
        }

        const ball = ballRef.current;
        const { position, velocity } = physicsRef.current;
        const section = sectionRef.current;

        // Apply gravity
        velocity.y += 0.5;

        // Apply friction
        velocity.x *= 0.98;
        velocity.y *= 0.98;

        // Update position
        position.x += velocity.x;
        position.y += velocity.y;

        // Boundary collision - right wall
        if (position.x + 80 > section.offsetWidth) {
            position.x = section.offsetWidth - 80;
            velocity.x = -velocity.x * 0.7;
            velocity.y -= Math.abs(velocity.x) * 0.3;
        }

        // Boundary collision - left wall
        if (position.x < 0) {
            position.x = 0;
            velocity.x = -velocity.x * 0.7;
            velocity.y -= Math.abs(velocity.x) * 0.3;
        }

        // Boundary collision - bottom
        if (position.y + 80 > section.offsetHeight) {
            position.y = section.offsetHeight - 80;
            velocity.y = -velocity.y * 0.7;

            if (Math.abs(velocity.y) < 1) {
                velocity.y = 0;
                velocity.x *= 0.8;
            }
        }

        // Boundary collision - top
        if (position.y < 0) {
            position.y = 0;
            velocity.y = -velocity.y * 0.7;
        }

        // Apply position
        ball.style.transform = `translate(${position.x}px, ${position.y}px)`;

        // Continue animation if ball is still moving or not settled at bottom
        if (Math.abs(velocity.x) > 0.1 ||
            Math.abs(velocity.y) > 0.1 ||
            position.y < section.offsetHeight - 80) {
            requestAnimationFrame(animateBall);
        } else {
            physicsRef.current.isAnimating = false;
        }
    };

    // Intersection observer
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    setIsVisible(entry.isIntersecting);
                    if (entry.isIntersecting) {
                        // Reset ball position when becoming visible
                        const section = sectionRef.current;
                        physicsRef.current.position = {
                            x: section.offsetWidth / 2 - 40,
                            y: 0
                        };
                        physicsRef.current.velocity = { x: 0, y: 0 };
                        if (!physicsRef.current.isAnimating) {
                            physicsRef.current.isAnimating = true;
                            animateBall();
                        }
                    }
                });
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    // 🏀 Enhanced Bouncing Ball Physics
    useEffect(() => {
        const ball = ballRef.current;
        if (!ball) return;

        // Convert pizza image to circular ball styling
        ball.style.borderRadius = "50%";
        ball.style.width = "120px";
        ball.style.height = "120px";
        ball.style.objectFit = "cover";
        ball.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";
        ball.style.position = "absolute";
        ball.style.left = "0";
        ball.style.top = "0";

        // Physics parameters
        const gravity = 0.5;
        const friction = 0.98;
        const bounceFactor = 0.7;
        const wallBoostFactor = 0.3;

        const updateBallPosition = () => {
            const { position, velocity } = physicsRef.current;
            const section = sectionRef.current;

            // Apply gravity
            velocity.y += gravity;

            // Apply friction
            velocity.x *= friction;
            velocity.y *= friction;

            // Update position
            position.x += velocity.x;
            position.y += velocity.y;

            // Boundary collision - right wall
            if (position.x + 80 > section.offsetWidth) {
                position.x = section.offsetWidth - 80;
                velocity.x = -velocity.x * bounceFactor;
                // Add extra boost when hitting walls
                velocity.y -= Math.abs(velocity.x) * wallBoostFactor;
            }

            // Boundary collision - left wall
            if (position.x < 0) {
                position.x = 0;
                velocity.x = -velocity.x * bounceFactor;
                // Add extra boost when hitting walls
                velocity.y -= Math.abs(velocity.x) * wallBoostFactor;
            }

            // Boundary collision - bottom
            if (position.y + 80 > section.offsetHeight) {
                position.y = section.offsetHeight - 80;
                velocity.y = -velocity.y * bounceFactor;

                // Add some horizontal movement when hitting bottom
                if (Math.abs(velocity.y) < 1) {
                    velocity.y = 0;
                    velocity.x *= 0.8;
                }
            }

            // Boundary collision - top (prevent going above section)
            if (position.y < 0) {
                position.y = 0;
                velocity.y = -velocity.y * bounceFactor;
            }

            // Apply position
            ball.style.transform = `translate(${position.x}px, ${position.y}px)`;
        };

        const handleScroll = (e) => {
            if (!isVisible) return;

            const { position, velocity, lastScrollY } = physicsRef.current;
            const section = sectionRef.current;
            const scrollDiff = window.scrollY - lastScrollY;
            physicsRef.current.lastScrollY = window.scrollY;

            // Only apply force if significant scroll
            if (Math.abs(scrollDiff) > 2) {
                // Calculate boost direction based on ball position
                const ballCenterX = position.x + 40;
                const sectionCenterX = section.offsetWidth / 2;

                // If ball is on left side, boost to right, and vice versa
                const directionX = ballCenterX < sectionCenterX ? 1 : -1;

                // Apply force based on scroll direction and ball position
                velocity.y -= scrollDiff * 0.15;
                velocity.x += directionX * Math.abs(scrollDiff) * 0.2;

                // Start animation if not already running
                if (!physicsRef.current.isAnimating) {
                    physicsRef.current.isAnimating = true;
                    animateBall();
                }
            }
        };

        const animateBall = (timestamp = 0) => {
            if (!isVisible) {
                physicsRef.current.isAnimating = false;
                return;
            }

            updateBallPosition();

            const { velocity, position } = physicsRef.current;
            const section = sectionRef.current;

            // Continue animation if ball is still moving or not settled at bottom
            if (Math.abs(velocity.x) > 0.1 ||
                Math.abs(velocity.y) > 0.1 ||
                position.y < section.offsetHeight - 80) {
                requestAnimationFrame(animateBall);
            } else {
                physicsRef.current.isAnimating = false;
            }
        };

        // Initial drop when component becomes visible
        if (isVisible) {
            const section = sectionRef.current;
            physicsRef.current.position = {
                x: section.offsetWidth / 2 - 40,
                y: 0
            };
            physicsRef.current.velocity = { x: 0, y: 0 };
            physicsRef.current.isAnimating = true;
            animateBall();
        }

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [isVisible]);

    // 🎉 Existing confetti + rocket effects (keep exactly the same)
    useEffect(() => {
        if (!isVisible) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let confetti = [];
        let rockets = [];
        let animationId;
        let lastFrameTime = 0;
        let restartTimeout;
        const frameRate = 60;
        const frameInterval = 1000 / frameRate;

        const colors = ["#FFC107", "#FFEB3B", "#4CAF50", "#2196F3", "#FF5722", "#E91E63", "#9C27B0"];

        const resizeCanvas = () => {
            const section = document.querySelector('.first-order-section');
            canvas.width = section.offsetWidth;
            canvas.height = section.offsetHeight;
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        const createConfetti = (x, y, count) => {
            for (let i = 0; i < count; i++) {
                confetti.push({
                    x: x,
                    y: y,
                    r: Math.random() * 8 + 3,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    tilt: Math.random() * 10 - 5,
                    tiltAngle: Math.random() * Math.PI * 2,
                    tiltAngleIncrement: Math.random() * 0.1 + 0.05,
                    speedX: Math.random() * 6 - 3,
                    speedY: Math.random() * 6 - 3,
                    gravity: 0.05,
                    opacity: 1,
                    life: 200 + Math.random() * 100
                });
            }
        };

        const createRocket = () => {
            const x = Math.random() * (canvas.width - 100) + 50;
            rockets.push({
                x: x,
                y: canvas.height + 20,
                speedY: -8 - Math.random() * 2,
                radius: 5 + Math.random() * 3,
                color: `hsl(${Math.random() * 60 + 10}, 100%, 70%)`,
                tailLength: 15,
                tailWidth: 3,
                exploded: false
            });
        };

        const drawRocket = (rocket) => {
            ctx.beginPath();
            ctx.arc(rocket.x, rocket.y, rocket.radius, 0, Math.PI * 2);
            ctx.fillStyle = rocket.color;
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(rocket.x, rocket.y + rocket.radius);
            ctx.lineTo(
                rocket.x + Math.random() * rocket.tailWidth - rocket.tailWidth / 2,
                rocket.y + rocket.tailLength
            );
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.7 + Math.random() * 0.3})`;
            ctx.lineWidth = 2;
            ctx.stroke();
        };

        const drawConfetti = () => {
            confetti.forEach((c) => {
                ctx.save();
                ctx.translate(c.x, c.y);
                ctx.rotate(c.tiltAngle);
                ctx.globalAlpha = c.opacity;
                ctx.fillStyle = c.color;
                ctx.fillRect(-c.r / 2, -c.r / 2, c.r, c.r);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.fillRect(-c.r / 4, -c.r / 4, c.r / 2, c.r / 2);
                ctx.restore();
            });
        };

        const updateRocket = () => {
            rockets.forEach((rocket, index) => {
                if (rocket.exploded) return;
                rocket.y += rocket.speedY;
                rocket.speedY *= 0.99;
                rocket.x += Math.sin(Date.now() * 0.005) * 0.3;
                if (rocket.y < canvas.height * 0.3 + Math.random() * 50) {
                    rocket.exploded = true;
                    createConfetti(rocket.x, rocket.y, 100);
                    setTimeout(() => {
                        rockets.splice(index, 1);
                    }, 100);
                }
            });
        };

        const updateConfetti = (deltaTime) => {
            confetti.forEach((c, index) => {
                c.tiltAngle += c.tiltAngleIncrement;
                c.x += c.speedX;
                c.y += c.speedY;
                c.speedY += c.gravity;
                c.life -= deltaTime * 0.1;
                c.opacity = c.life / 200;
                if (c.life <= 0 || c.y > canvas.height + 50) {
                    confetti.splice(index, 1);
                }
            });
        };

        const startAnimation = () => {
            rockets = [];
            confetti = [];
            createRocket();
            setTimeout(createRocket, 800);
            setTimeout(createRocket, 1600);
            restartTimeout = setTimeout(() => {
                startAnimation();
            }, 10000);
        };

        const animate = (timestamp) => {
            if (!isVisible) return;
            animationId = requestAnimationFrame(animate);
            const deltaTime = timestamp - lastFrameTime;
            if (deltaTime < frameInterval) return;
            lastFrameTime = timestamp - (deltaTime % frameInterval);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            updateRocket();
            updateConfetti(deltaTime);
            drawConfetti();
            rockets.forEach(drawRocket);
        };

        startAnimation();
        animate();

        return () => {
            cancelAnimationFrame(animationId);
            clearTimeout(restartTimeout);
            window.removeEventListener("resize", resizeCanvas);
        };
    }, [isVisible]);

    return (
        <div className="first-order-section" ref={sectionRef}>
            <canvas ref={canvasRef} className="confetti-canvas"></canvas>
            <div className="first-order-h2">
                <h2>🎉 First Order Special!</h2>
            </div>
            <div className="first-order-section-imgs">
                <img
                    ref={ballRef}
                    src={firstOrderPizza}
                    className="bouncing-ball"
                    alt="Special Offer"
                    style={{ display: isVisible ? 'block' : 'none' }}
                />
            </div>
            <div className="first-order-content">
                <p>Get <span>25% OFF</span> on our <b>First Order</b></p>
                <p className="first-order-subtext">Limited time offer - Order now!</p>
                <a href="#" className='first-order-section-order-now'>Order Now</a>
            </div>
        </div>
    );
};

export default FirstOrder;