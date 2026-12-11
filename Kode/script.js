
// Finder alle billeder med klassen "panel-image"
const panelImages = document.querySelectorAll(".panel-image");


// Gennemgår alle billederne ét ad gangen
panelImages.forEach(function(image) {

    // Opretter et nyt billede i browseren
    const preloadImage = new Image();

    // Indlæser billedet på forhånd
    preloadImage.src = image.src;

});
