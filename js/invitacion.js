document.addEventListener('DOMContentLoaded', function() {
    const btnSi = document.getElementById('btnSi');
    const btnNo = document.getElementById('btnNo');
    const mensajeDrama = document.getElementById('mensajeDrama');
    let frases = [
        '¿Y si vamos juntos a Kushi? 🍣',
        '¡No me digas que no! La amistad entre nosotros merece makis.',
        '¿Recuerdas todas las veces que me has hecho reír? No me dejes ir solo.',
        '¡Vamos a celebrar nuestra amistad en Kushi! ¿Sí?',
        '¿Quién mejor que tú para compartir una buena comida?',
        'No acepto un no por respuesta, ¡Kushi nos espera!',
        'Una amistad sincera merece el mejor restaurante. ¿Vamos juntos?'
    ];
    let noCount = 0;

    btnNo.addEventListener('click', function() {
        mensajeDrama.textContent = frases[noCount % frases.length];
        noCount++;
        btnSi.style.transform = `scale(${1 + noCount * 0.2})`;
    });

    btnSi.addEventListener('click', function() {
        alert('¡Sabía que dirías que sí! Vamos a Kushi ');
        window.location.href = '../index.html';
    });
});
