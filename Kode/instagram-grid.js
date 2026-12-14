// Finds every keyboard-accessible post button in the grid.
const posts = Array.from(document.querySelectorAll(".post")); // Stores the posts in display order for modal navigation.
// Finds the native dialog used to display a selected post.
const modal = document.querySelector("#postModal"); // Stores the dialog element.
// Finds the image element used by image posts.
const modalImage = document.querySelector("#modalImage"); // Stores the image shown in the modal.
// Finds the video player used by video posts.
const modalVideo = document.querySelector("#modalVideo"); // Stores the video shown in the modal.
// Finds the video source nested inside the player.
const modalVideoSource = document.querySelector("#modalVideoSource"); // Stores the replaceable video source element.
// Finds the wrapper that receives video-specific mobile styling.
const modalMedia = document.querySelector(".modal-media"); // Stores the media region around the selected post.
// Finds the close button inside the dialog.
const closeModalButton = document.querySelector("#closeModal"); // Stores the modal close control.
// Finds the buttons that navigate between posts.
const nextPostButton = document.querySelector("#nextPost"); // Stores the next-post control.
const previousPostButton = document.querySelector("#prevPost"); // Stores the previous-post control.
// Finds the button that navigates between carousel images.
const nextSlideButton = document.querySelector("#nextSlide"); // Stores the next-image control.
// Tracks which post is currently open.
let currentPostIndex = 0; // Starts at the first post until a post is selected.
// Tracks which image is selected within a carousel.
let currentSlideIndex = 0; // Starts at the first image in each carousel.
// Stores all image paths for the currently selected post.
let currentImages = []; // Remains empty while a video post is selected.

// Wraps a post index so navigation continues at either end of the grid.
function wrapPostIndex(index) { // Receives a requested post position.
    // Calculates a positive position even when navigating backward.
    return (index + posts.length) % posts.length; // Keeps the selected index inside the post list.
} // Ends the post-index helper.

// Displays the requested image in the current carousel.
function showSlide(index) { // Receives the zero-based image position.
    // Saves the selected image position.
    currentSlideIndex = index; // Keeps keyboard and button navigation synchronized.
    // Updates the visible image source.
    modalImage.src = currentImages[currentSlideIndex]; // Displays the selected carousel image.
    // Shows the image arrow only when there is more than one image.
    nextSlideButton.style.display = currentImages.length > 1 ? "flex" : "none"; // Hides an unusable arrow on single-image posts.
} // Ends the carousel display helper.

// Moves forward or backward through the current carousel.
function changeSlide(direction) { // Receives 1 for next or -1 for previous.
    // Stops if the current post is not an image carousel.
    if (currentImages.length < 2) { // Prevents invalid image indexing for single images and videos.
        return; // Leaves the current media unchanged.
    } // Ends the carousel guard.
    // Wraps the new position around the carousel ends.
    const nextIndex = (currentSlideIndex + direction + currentImages.length) % currentImages.length; // Keeps navigation within the image list.
    // Displays the newly selected carousel image.
    showSlide(nextIndex); // Updates both the image and its current index.
} // Ends the carousel navigation helper.

// Opens a post in the modal and selects its media.
function showPost(index) { // Receives the post position to display.
    // Saves the selected post position while wrapping at the grid edges.
    currentPostIndex = wrapPostIndex(index); // Makes previous/next post navigation loop.
    // Selects the post element from the grid.
    const post = posts[currentPostIndex]; // Reads media data from the selected button.
    // Reads the post's declared media type.
    const type = post.dataset.type; // Chooses whether the modal shows an image or video.
    // Stops any video left from the previous post.
    modalVideo.pause(); // Prevents background playback while changing posts.
    // Hides the image carousel arrow until the selected media is known.
    nextSlideButton.style.display = "none"; // Prevents a stale arrow from appearing on videos.
    // Resets the carousel position for the selected post.
    currentSlideIndex = 0; // Starts each image post from its first slide.
    // Loads the selected post as an image or a video.
    if (type === "image") { // Handles image posts and image carousels.
        // Loads the declared carousel list or falls back to the thumbnail source.
        currentImages = post.dataset.images ? JSON.parse(post.dataset.images) : [post.dataset.src]; // Supports one or many images per post.
        // Rejects malformed carousel data instead of silently showing an invalid image.
        if (!Array.isArray(currentImages) || currentImages.length === 0) { // Verifies the configured image list.
            throw new Error(`Instagram-opslag ${currentPostIndex + 1} mangler gyldige billeder.`); // Reports the broken post configuration.
        } // Ends the image-list validation.
        // Removes video-specific sizing from the media wrapper.
        modalMedia.classList.remove("video-media"); // Restores the image aspect ratio on mobile.
        // Shows the image and hides the video player.
        modalImage.style.display = "block"; // Makes the selected image visible.
        modalVideo.style.display = "none"; // Hides any previously selected video.
        // Displays the first image and updates the carousel arrow.
        showSlide(0); // Initializes the current post's image carousel.
    } else if (type === "video") { // Handles video posts.
        // Clears image state so keyboard arrows navigate between posts.
        currentImages = []; // Prevents video posts from being treated as image carousels.
        // Applies the vertical video ratio on mobile.
        modalMedia.classList.add("video-media"); // Makes the media wrapper match the video's shape.
        // Hides the image and shows the video player.
        modalImage.style.display = "none"; // Removes the previous image from view.
        modalVideo.style.display = "block"; // Makes the selected video visible.
        // Uses the selected post's poster when one is provided.
        if (post.dataset.poster) { // Checks whether the post has a video thumbnail.
            modalVideo.poster = post.dataset.poster; // Shows the matching thumbnail before playback.
        } else { // Handles video posts without a poster.
            modalVideo.removeAttribute("poster"); // Prevents a poster from an earlier video remaining visible.
        } // Ends the poster selection.
        // Loads the selected video file into the player.
        modalVideoSource.src = post.dataset.src; // Points the player to the selected post's video.
        // Enables continuous playback for each video post.
        modalVideo.loop = true; // Restarts the video automatically at its end.
        // Loads the newly assigned source before playback.
        modalVideo.load(); // Resets the player to the selected video.
    } else { // Handles unsupported or missing media types.
        // Reports the invalid post type so it can be corrected.
        throw new Error(`Ukendt medietype på Instagram-opslag ${currentPostIndex + 1}.`); // Avoids a success-shaped empty modal.
    } // Ends the media-type selection.
    // Opens the dialog if it is not already open.
    if (!modal.open) { // Avoids calling showModal twice during post navigation.
        modal.showModal(); // Opens the accessible native dialog.
    } // Ends the dialog-open guard.
    // Starts video playback in response to the user's post click.
    if (type === "video") { // Runs playback only for a video post.
        modalVideo.play().catch(function(error) { // Handles browser or media errors explicitly.
            console.error("Videoen kunne ikke startes:", error); // Reports playback failures for debugging.
        }); // Ends the video playback failure handler.
    } // Ends the video-playback condition.
} // Ends the post display helper.

// Opens the selected grid post when its button is activated.
posts.forEach(function(post, index) { // Visits each post button and its position.
    // Connects the button activation to the modal display helper.
    post.addEventListener("click", function() { // Supports both pointer and keyboard activation.
        // Opens the post associated with this grid button.
        showPost(index); // Loads media and opens the dialog.
    }); // Ends the post activation listener.
}); // Ends the post-button setup.

// Moves to the next image when the carousel arrow is activated.
nextSlideButton.addEventListener("click", function() { // Listens for activation of the image arrow.
    // Displays the following carousel image.
    changeSlide(1); // Wraps to the first image when the carousel ends.
}); // Ends the carousel button listener.

// Moves to the following post when its navigation button is activated.
nextPostButton.addEventListener("click", function() { // Listens for the next-post control.
    // Opens the next post in grid order.
    showPost(currentPostIndex + 1); // Wraps to the first post after the last.
}); // Ends the next-post button listener.

// Moves to the previous post when its navigation button is activated.
previousPostButton.addEventListener("click", function() { // Listens for the previous-post control.
    // Opens the previous post in grid order.
    showPost(currentPostIndex - 1); // Wraps to the last post before the first.
}); // Ends the previous-post button listener.

// Closes the dialog when the close button is activated.
closeModalButton.addEventListener("click", function() { // Listens for the visible close control.
    // Closes the native dialog and triggers its close event.
    modal.close(); // Lets the close handler stop video playback.
}); // Ends the close-button listener.

// Stops video playback whenever the native dialog closes.
modal.addEventListener("close", function() { // Handles the close button, Escape key and scripted closes.
    // Pauses the video so it cannot play behind the page.
    modalVideo.pause(); // Stops video playback after the dialog closes.
}); // Ends the dialog close listener.

// Closes the dialog when the user clicks its backdrop.
modal.addEventListener("click", function(event) { // Checks clicks inside the full-screen dialog.
    // Ignores clicks on content and controls.
    if (event.target === modal) { // Runs only when the backdrop itself receives the click.
        // Closes the dialog and lets the close event pause media.
        modal.close(); // Returns the visitor to the grid.
    } // Ends the backdrop-click condition.
}); // Ends the backdrop-click listener.

// Supports previous and next navigation with the keyboard.
document.addEventListener("keydown", function(event) { // Watches keyboard input while the page is open.
    // Leaves cursor movement available while typing a comment.
    if (event.target instanceof HTMLInputElement) { // Avoids hijacking left and right arrows inside the input.
        return; // Preserves the comment field's normal keyboard behavior.
    } // Ends the input-focus guard.
    // Handles navigation only while the post dialog is open.
    if (modal.open && event.key === "ArrowRight") { // Detects right-arrow navigation in the dialog.
        // Changes carousel images when the post has multiple images.
        if (currentImages.length > 1) { // Keeps keyboard behavior aligned with carousel controls.
            changeSlide(1); // Advances to the following image.
        } else { // Navigates to another post when no carousel is active.
            showPost(currentPostIndex + 1); // Advances to the next post.
        } // Ends right-arrow behavior.
    } else if (modal.open && event.key === "ArrowLeft") { // Detects left-arrow navigation in the dialog.
        // Changes carousel images when the post has multiple images.
        if (currentImages.length > 1) { // Keeps keyboard behavior aligned with carousel controls.
            changeSlide(-1); // Returns to the preceding image.
        } else { // Navigates to another post when no carousel is active.
            showPost(currentPostIndex - 1); // Returns to the previous post.
        } // Ends left-arrow behavior.
    } // Ends keyboard navigation.
}); // Ends the keyboard listener.
