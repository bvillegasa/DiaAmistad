document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('florCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    // Flor blanca con centro amarillo
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const petalLength = 60;
    const petalWidth = 28;
    const numPetals = 8;
    // Dibujar pétalos
    for (let i = 0; i < numPetals; i++) {
        const angle = (2 * Math.PI / numPetals) * i;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, -petalLength/2, petalWidth, petalLength, 0, 0, 2 * Math.PI);
        ctx.fillStyle = '#fff';
        ctx.shadowColor = '#ccc';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
    }
    // Centro amarillo
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffe066';
    ctx.shadowColor = '#f6d365';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.restore();
});