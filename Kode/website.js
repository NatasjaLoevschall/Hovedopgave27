
// Finder tekstbåndet i HTML
const marquee = document.querySelector("#marquee");

// Finder den originale tekst
const text = marquee.querySelector(".marquee-text");

// Kopierer teksten
const copy = text.cloneNode(true);

// Indsætter kopien efter den originale tekst
marquee.appendChild(copy);


// Bestemmer hastigheden i pixels pr. sekund
const speed = 230;

// Holder styr på tekstens placering
let position = 0;

// Gemmer tidspunktet for sidste animation
let lastTime = 0;


// Funktion der styrer bevægelsen
function animate(time) {

    // Beregner tiden mellem animationstrin
    const deltaTime = (time - lastTime) / 1000;

    // Opdaterer tidspunktet
    lastTime = time;

    // Flytter teksten mod venstre
    position -= speed * deltaTime;

    // Måler bredden på den originale tekst inkl. afstand
    const textWidth = text.offsetWidth;

    // Når den første tekst er kørt ud,
    // flyttes positionen én tekstbredde frem
    if (Math.abs(position) >= textWidth) {
        position += textWidth;
    }

    // Opdaterer tekstens placering
    marquee.style.transform = `translateX(${position}px)`;

    // Fortsætter animationen
    requestAnimationFrame(animate);
}


// Starter animationen
requestAnimationFrame(animate);
