
/* THE DIGITAL ATELIER
   Home Page Canvas Animation
*/

const canvas = document.getElementById("hero-canvas");
const ctx = canvas.getContext("2d");

let width;
let height;
let particles = [];
let rotation = 0;

// Set up the canvas dimensions
function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;

    ctx.setTransform(
        window.devicePixelRatio,
        0,
        0,
        window.devicePixelRatio,
        0,
        0
    );

    width = rect.width;
    height = rect.height;

    createParticles();
}

// Create floating particles
function createParticles() {
    particles = [];

    for (let i = 0; i < 35; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 0.5 + 0.2,
            opacity: Math.random() * 0.7 + 0.2
        });
    }
}

// Draw the gold ring
function drawRing() {
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.28;

    ctx.save();

    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);

    ctx.beginPath();
    ctx.ellipse(0, 0, radius, radius * 1.35, 0, 0, Math.PI * 2);

    ctx.strokeStyle = "#c6a76b";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();

    // Draw a second ring
    ctx.beginPath();
    ctx.ellipse(
        centerX,
        centerY,
        radius * 1.1,
        radius * 0.8,
        rotation * 0.5,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle = "rgba(198, 167, 107, 0.35)";
    ctx.lineWidth = 1;
    ctx.stroke();
}

// Draw the floating particles
function drawParticles() {
    particles.forEach(function(particle) {
        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(198, 167, 107, ${particle.opacity})`;
        ctx.fill();

        particle.y -= particle.speed;

        if (particle.y < 0) {
            particle.y = height;
            particle.x = Math.random() * width;
        }
    });
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, width, height);

    drawRing();
    drawParticles();

    rotation += 0.003;

    requestAnimationFrame(animate);
}

// Start the animation
resizeCanvas();
animate();

// Keep the animation responsive
window.addEventListener("resize", resizeCanvas);
