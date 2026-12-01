
/* THE DIGITAL ATELIER
   Media Page Canvas Animation
*/

const canvas = document.getElementById("fashion-canvas");
const ctx = canvas.getContext("2d");

let width;
let height;
let time = 0;

// Set canvas dimensions
function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;

    canvas.width = rect.width * pixelRatio;
    canvas.height = rect.height * pixelRatio;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    width = rect.width;
    height = rect.height;
}

// Draw flowing fabric-inspired lines
function drawFabric() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < 18; i++) {
        ctx.beginPath();

        const offset = i * 18;

        for (let x = 0; x <= width; x += 5) {
            const wave = Math.sin(x * 0.008 + time + i * 0.25) * 35;
            const secondWave = Math.cos(x * 0.015 - time) * 15;

            const y = height / 2 + wave + secondWave + offset - 150;

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.strokeStyle = `rgba(198, 167, 107, ${0.15 + i * 0.025})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
    }

    time += 0.015;

    requestAnimationFrame(drawFabric);
}

// Start animation
resizeCanvas();
drawFabric();

window.addEventListener("resize", resizeCanvas);
