
const posts = Array.from(document.querySelectorAll(".post")); // Finder alle opslag med klassen .post og samler dem i en liste, så JavaScript kan åbne dem og kende deres rækkefølge.

const modal = document.querySelector("#postModal"); // Finder dialogvinduet, der åbnes, når man klikker på et opslag.

const modalImage = document.querySelector("#modalImage"); // Finder billedfeltet inde i dialogvinduet, hvor et opslag kan vises.

const modalVideo = document.querySelector("#modalVideo"); // Finder videoafspilleren, som bruges, når opslaget er en video.

const modalVideoSource = document.querySelector("#modalVideoSource"); // Finder videoens kildeelement, hvor stien til den valgte videofil sættes.

const modalMedia = document.querySelector(".modal-media"); // Finder beholderen omkring billedet eller videoen, så den kan få det rigtige format.

const closeModalButton = document.querySelector("#closeModal"); // Finder krydsknappen, som lukker dialogvinduet.

const nextPostButton = document.querySelector("#nextPost"); // Finder pilen, der åbner næste opslag i rækken.
const previousPostButton = document.querySelector("#prevPost"); // Finder pilen, der åbner forrige opslag i rækken.

const nextSlideButton = document.querySelector("#nextSlide"); // Finder pilen, der skifter mellem billeder i et opslag med flere billeder.

let currentPostIndex = 0; // Gemmer nummeret på det opslag, der vises lige nu; det bruges til at finde næste og forrige opslag.

let currentSlideIndex = 0; // Gemmer nummeret på billedet, der vises lige nu i opslagets billedserie.

let currentImages = []; // Gemmer filstierne til billederne i det åbne opslag; listen er tom, når opslaget er en video.


function wrapPostIndex(index) { // Holder opslagsskiftet inden for listen, så næste efter sidste opslag bliver det første og omvendt.

    return (index + posts.length) % posts.length; // Bruger resten efter division til at lave et gyldigt opslagnummer, også når index er negativt.
} // Afslutter funktionen, der får opslagsskiftet til at fortsætte rundt i en cirkel.


function showSlide(index) { // Viser ét bestemt billede fra det opslag, der allerede er åbent.

    currentSlideIndex = index; // Gemmer billedets nummer, så knapper og piletaster ved, hvilket billede der vises.

    modalImage.src = currentImages[currentSlideIndex]; // Henter billedfilens sti fra listen og sætter den som kilden til billedet i dialogvinduet.

    nextSlideButton.style.display = currentImages.length > 1 ? "flex" : "none"; // Viser pilen, hvis opslaget har flere billeder; ellers skjules pilen, fordi der ikke er noget at bladre til.
} // Afslutter funktionen, der opdaterer billedet og pilens synlighed.


function changeSlide(direction) { // Skifter billedet i det åbne opslag; direction er 1 frem eller -1 tilbage.

    if (currentImages.length < 2) { // Tjekker om der er færre end to billeder, hvor et skift ikke giver mening.
        return; // Stopper funktionen her, så den ikke prøver at vise et billede, der ikke findes.
    } // Afslutter tjekket for om opslaget overhovedet har flere billeder.

    const nextIndex = (currentSlideIndex + direction + currentImages.length) % currentImages.length; // Regner nummeret på det næste billede ud og hopper tilbage til starten, hvis man går forbi sidste billede.

    showSlide(nextIndex); // Sender det nye billednummer videre, så det rigtige billede bliver vist.
} // Afslutter funktionen, der beregner og viser næste eller forrige billede.


function showPost(index) { // Åbner opslaget på den ønskede plads i listen og viser dets billeder eller video.

    currentPostIndex = wrapPostIndex(index); // Sikrer først, at opslagets nummer passer til listen, også ved skift forbi listens start eller slutning.

    const post = posts[currentPostIndex]; // Henter selve opslagets knap fra listen; dens data-attributter indeholder mediefilernes oplysninger.

    const type = post.dataset.type; // Læser mærket data-type fra opslagets HTML-knap; mærket fortæller, om opslaget indeholder et billede eller en video.

    modalVideo.pause(); // Sætter en eventuel video fra det forrige opslag på pause, så den ikke fortsætter i baggrunden.

    nextSlideButton.style.display = "none"; // Skjuler billedpilen med det samme, så den ikke kort vises på et opslag uden flere billeder.

    currentSlideIndex = 0; // Starter altid på første billede, når et nyt opslag åbnes.

    if (type === "image") { // Vælger billedvisningen, når opslaget indeholder et billede.

        currentImages = post.dataset.images ? JSON.parse(post.dataset.images) : [post.dataset.src]; // Hvis knappen har en liste med billeder, laves HTML-teksten om til en JavaScript-liste; ellers laves en liste med opslagets ene billedsti.

        if (!Array.isArray(currentImages) || currentImages.length === 0) { // Kontrollerer, at billeddataene faktisk er en liste, og at listen indeholder mindst ét billede.
            throw new Error(`Instagram-opslag ${currentPostIndex + 1} mangler gyldige billeder.`); // Stopper med en tydelig fejl i stedet for at åbne et tomt eller ødelagt opslag.
        } // Afslutter kontrollen af billedlisten.

        modalMedia.classList.remove("video-media"); // Fjerner videoens særlige størrelsesformat, så billedet får den normale billedramme.

        modalImage.style.display = "block"; // Gør billedfeltet synligt i dialogvinduet.
        modalVideo.style.display = "none"; // Skjuler videoafspilleren, så billedet ikke vises sammen med en gammel video.

        showSlide(0); // Viser listens første billede og opdaterer samtidig den aktuelle billedposition.
    } else if (type === "video") { // Gør klar til at vise video, hvis opslagets type er video.

        currentImages = []; // Tømmer billedlisten, så tastaturstyringen ved, at der ikke er en billedserie at skifte i.

        modalMedia.classList.add("video-media"); // Tilføjer CSS-klassen, der giver medieområdet videoens stående format.

        modalImage.style.display = "none"; // Skjuler billedet fra det forrige opslag.
        modalVideo.style.display = "block"; // Gør videoafspilleren synlig i dialogvinduet.

        if (post.dataset.poster) { // Tjekker om videoopslaget har et miniaturebillede.
            modalVideo.poster = post.dataset.poster; // Viser opslagets miniaturebillede, før videoen starter.
        } else { // Bruges, når opslaget ikke har angivet et miniaturebillede til videoen.
            modalVideo.removeAttribute("poster"); // Fjerner et eventuelt miniaturebillede fra den forrige video, så det ikke bliver vist ved en fejl.
        } // Afslutter valget af videoens miniaturebillede.

        modalVideoSource.src = post.dataset.src; // Sætter videoafspillerens kilde til videofilen, der hører til dette opslag.

        modalVideo.loop = true; // Får videoen til automatisk at starte forfra, når den når slutningen.

        modalVideo.load(); // Beder browseren om at hente den nye videofil, som lige er valgt.
    } else { // Bruges, hvis opslaget hverken er markeret som billede eller video.

        throw new Error(`Ukendt medietype på Instagram-opslag ${currentPostIndex + 1}.`); // Stopper med en tydelig fejl, så en forkert medietype ikke giver et tomt dialogvindue.
    } // Afslutter valget mellem billede, video og en ugyldig medietype.

    if (!modal.open) { // Tjekker om dialogvinduet er lukket, så showModal ikke kaldes på et vindue, der allerede er åbent.
        modal.showModal(); // Åbner dialogvinduet oven på siden og viser det valgte opslag.
    } // Afslutter kontrollen af, om dialogvinduet skal åbnes.

    if (type === "video") { // Starter kun afspilning her, hvis det valgte opslag er en video.
        modalVideo.play().catch(function(error) { // Beder browseren starte videoen; hvis den ikke kan afspilles, sendes fejlen videre til funktionen nedenunder.
            console.error("Videoen kunne ikke startes:", error); // Skriver fejlårsagen i udviklerkonsollen, hvis browseren ikke kan afspille videoen.
        }); // Afslutter fejlhåndteringen for videoafspilningen.
    } // Afslutter kontrollen af, om opslaget er en video.
} // Afslutter funktionen, der skifter indholdet i dialogvinduet til et valgt opslag.


posts.forEach(function(post, index) { // Går alle opslag igennem ét ad gangen; post er opslaget, og index er dets nummer i listen.

    post.addEventListener("click", function() { // Lytter efter klik på opslagets knap, så et klik kan åbne det.

        showPost(index); // Åbner det opslag, man klikkede på, ved at sende dets nummer til showPost.
    }); // Afslutter klik-lytteren for dette opslag.
}); // Afslutter gennemgangen, hvor alle opslag får deres egen klik-lytter.


nextSlideButton.addEventListener("click", function() { // Lytter efter klik på pilen til næste billede.

    changeSlide(1); // Sender 1 til funktionen for at bede den gå ét billede frem.
}); // Afslutter klik-lytteren for næste-billede-pilen.


nextPostButton.addEventListener("click", function() { // Lytter efter klik på pilen til næste opslag.

    showPost(currentPostIndex + 1); // Lægger 1 til det aktuelle opslagnummer og åbner dermed det næste opslag.
}); // Afslutter klik-lytteren for næste-opslag-pilen.


previousPostButton.addEventListener("click", function() { // Lytter efter klik på pilen til forrige opslag.

    showPost(currentPostIndex - 1); // Trækker 1 fra det aktuelle opslagnummer og åbner dermed det forrige opslag.
}); // Afslutter klik-lytteren for forrige-opslag-pilen.


closeModalButton.addEventListener("click", function() { // Lytter efter klik på krydsknappen i dialogvinduet.

    modal.close(); // Lukker dialogvinduet; lukningen håndteres også af close-lytteren nedenfor.
}); // Afslutter klik-lytteren for krydsknappen.


modal.addEventListener("close", function() { // Kører hver gang dialogvinduet lukkes, også hvis brugeren trykker Escape.

    modalVideo.pause(); // Stopper videoen, så lyden eller billedet ikke fortsætter, efter dialogvinduet er væk.
}); // Afslutter lytteren, der rydder op efter lukning af dialogvinduet.


modal.addEventListener("click", function(event) { // Lytter efter klik på dialogen for at kunne lukke den via baggrunden.

    if (event.target === modal) { // Tjekker at selve baggrunden blev klikket, ikke billedet, teksten eller en knap inde i dialogen.

        modal.close(); // Lukker dialogvinduet, fordi brugeren klikkede uden for opslagets indhold.
    } // Afslutter tjekket af, om klikket ramte baggrunden.
}); // Afslutter klik-lytteren på dialogvinduet.


document.addEventListener("keydown", function(event) { // Lytter efter tastetryk på hele siden, så piletasterne kan styre opslaget.

    if (event.target instanceof HTMLInputElement) { // Tjekker om brugeren skriver i et inputfelt, hvor piletasterne skal flytte markøren.
        return; // Stopper tastaturstyringen her, så piletasterne ikke skifter opslag, mens man skriver.
    } // Afslutter kontrollen af, om fokus er i et tekstfelt.

    if (modal.open && event.key === "ArrowRight") { // Reagerer kun, hvis dialogvinduet er åbent, og brugeren trykker på højre pil.

        if (currentImages.length > 1) { // Tjekker om opslaget har flere billeder; så skal pilen skifte billede i stedet for opslag.
            changeSlide(1); // Går til næste billede i det samme opslag.
        } else { // Bruges, hvis opslaget kun har ét billede eller er en video.
            showPost(currentPostIndex + 1); // Går i stedet videre til næste opslag.
        } // Afslutter valget mellem at skifte billede eller opslag med højre pil.
    } else if (modal.open && event.key === "ArrowLeft") { // Reagerer kun, hvis dialogvinduet er åbent, og brugeren trykker på venstre pil.

        if (currentImages.length > 1) { // Tjekker om opslaget har flere billeder; så skal pilen skifte billede i stedet for opslag.
            changeSlide(-1); // Går til forrige billede i det samme opslag.
        } else { // Bruges, hvis opslaget kun har ét billede eller er en video.
            showPost(currentPostIndex - 1); // Går i stedet tilbage til forrige opslag.
        } // Afslutter valget mellem at skifte billede eller opslag med venstre pil.
    } // Afslutter tastaturkontrollen, der kun virker, mens dialogen er åben.
}); // Afslutter lytteren for tastetryk på siden.
