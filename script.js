
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width;
let height;
let snowflakes = [];

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    snowflakes = [];

    // Создаём 350 снежинок
    for (let i = 0; i < 350; i++) {
        snowflakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 3 + 0.7,
            speed: Math.random() * 2.5 + 0.8,
            wind: Math.random() * 1.2 - 0.6,
            opacity: Math.random() * 0.7 + 0.3
        });
    }
}

function drawSnow() {
    ctx.clearRect(0, 0, width, height);

    snowflakes.forEach(flake => {
        ctx.beginPath();

        ctx.fillStyle = `rgba(220, 245, 255, ${flake.opacity})`;

        ctx.shadowBlur = 5;
        ctx.shadowColor = "rgba(200, 235, 255, 0.8)";

        ctx.arc(
            flake.x,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

        flake.y += flake.speed;
        flake.x += flake.wind;

        // Возвращаем снежинки наверх
        if (flake.y > height) {
            flake.y = -5;
            flake.x = Math.random() * width;
        }

        if (flake.x > width) flake.x = 0;
        if (flake.x < 0) flake.x = width;
    });

    requestAnimationFrame(drawSnow);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
drawSnow();
