
const marquee = document.querySelector("#marquee"); // Finder det nødvendige element på siden.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; // Tjekker browserens indstilling for reduceret bevægelse.


if (marquee && !reduceMotion) { // Kører kun animationen, hvis båndet findes, og brugeren ikke har valgt mindre bevægelse.

    const text = marquee.querySelector(".marquee-text"); // Henter den oprindelige tekst i bevægelsesbåndet.

    if (text) { // Fortsætter kun, hvis der findes en tekst, der kan kopieres.

        const copy = text.cloneNode(true); // Laver en kopi af teksten, så båndet kan fortsætte uden et tomt mellemrum.

        copy.setAttribute("aria-hidden", "true"); // Skjuler kopien for skærmlæsere, så teksten ikke bliver læst op to gange.

        marquee.append(copy); // Sætter tekstkopien efter originalen, så båndet kan køre i ring.

        const speed = 250; // Bestemmer hvor hurtigt teksten bevæger sig.

        let position = 0; // Holder styr på tekstbåndets vandrette placering.

        let previousTime = 0; // Gemmer tidspunktet fra den forrige animationsramme.

        function animate(time) { // Flytter tekstbåndet lidt for hver animationsramme.

            const elapsed = previousTime === 0 ? 0 : (time - previousTime) / 1000; // Beregner hvor lang tid der er gået siden forrige animationsramme.

            previousTime = time; // Gemmer tidspunktet, så næste rammes tidsforskel kan beregnes.

            position -= speed * elapsed; // Flytter teksten mod venstre med den valgte hastighed.

            const textWidth = text.getBoundingClientRect().width; // Måler tekstens bredde for at lave et jævnt loop.

            if (textWidth > 0 && Math.abs(position) >= textWidth) { // Starter båndet forfra, når teksten er flyttet en hel tekstbredde.

                position += textWidth; // Flytter båndet én tekstbredde frem, så bevægelsen kan fortsætte uden mellemrum.
            } // Afslutter den aktuelle kodeblok eller hændelseslytter.

            marquee.style.transform = `translateX(${position}px)`; // Flytter hele tekstbåndet til den nye vandrette placering.

            window.requestAnimationFrame(animate); // Beder browseren om at køre animationen igen ved næste skærmopdatering.
        } // Afslutter den aktuelle kodeblok eller hændelseslytter.

        window.requestAnimationFrame(animate); // Beder browseren om at køre animationen igen ved næste skærmopdatering.
    } // Afslutter den aktuelle kodeblok eller hændelseslytter.
} // Afslutter den aktuelle kodeblok eller hændelseslytter.
