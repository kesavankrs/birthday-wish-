// 1. Typing Effect
const textToType = "Happy Birthday, Sandy!"; // Change this to their name!
const typingElement = document.getElementById("typing-text");
let index = 0;

function typeWriter() {
    if (index < textToType.length) {
        typingElement.innerHTML += textToType.charAt(index);
        index++;
        setTimeout(typeWriter, 150); // Adjust speed here
    }
}

// Start typing when page loads
window.onload = function() {
    setTimeout(typeWriter, 1000); // Wait 1 second before starting
    createFloatingElements();
};

// 2. Scroll to Gallery AND Play Music
function scrollToGallery() {
    // Start the music
    const music = document.getElementById("bg-music");
    music.play().catch(error => {
        console.log("Music play failed:", error);
    });

    // Scroll down smoothly
    document.getElementById("gallery").scrollIntoView({ behavior: 'smooth' });
}

// 3. Floating Hearts & Butterflies Background
function createFloatingElements() {
    const container = document.getElementById("background-elements");
    const symbols = ['❤', '🦋', '✨', '🌸']; // Hearts, Butterflies, Sparkles
    
    // Create 20 floating elements
    for (let i = 0; i < 20; i++) {
        const el = document.createElement('div');
        el.classList.add('floating-item');
        el.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        
        // Random positioning
        el.style.left = Math.random() * 100 + 'vw';
        el.style.animationDuration = (Math.random() * 5 + 5) + 's'; // Between 5-10s
        el.style.fontSize = (Math.random() * 20 + 10) + 'px'; // Random size
        
        container.appendChild(el);
    }
}