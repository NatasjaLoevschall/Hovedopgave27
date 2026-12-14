// Finds the moving brand-message track in the page.
const marquee = document.querySelector("#marquee"); // Stores the track element or null when it is absent.
// Checks whether the visitor prefers reduced motion.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; // Stores the current motion preference.

// Starts the animation only when its required elements exist and motion is allowed.
if (marquee && !reduceMotion) { // Prevents errors on pages without the marquee and respects accessibility settings.
    // Finds the original brand-message text.
    const text = marquee.querySelector(".marquee-text"); // Keeps a reference to the original text for measuring its width.
    // Continues only when the original message exists.
    if (text) { // Avoids cloning or animating a missing message.
        // Creates a second copy so the marquee can loop without an empty gap.
        const copy = text.cloneNode(true); // Duplicates the original message and its styling.
        // Hides the duplicate from screen readers.
        copy.setAttribute("aria-hidden", "true"); // Prevents the same text from being announced twice.
        // Adds the duplicate after the original message.
        marquee.append(copy); // Creates a continuous visual track.
        // Sets the scroll speed in pixels per second.
        const speed = 250; // Keeps a consistent speed across screen sizes.
        // Tracks the track's horizontal position.
        let position = 0; // Starts the message at its initial position.
        // Stores the previous animation timestamp.
        let previousTime = 0; // Allows elapsed time to be measured between frames.
        // Defines one frame of the marquee animation.
        function animate(time) { // Receives the browser's current animation timestamp.
            // Calculates elapsed seconds and avoids a large first-frame jump.
            const elapsed = previousTime === 0 ? 0 : (time - previousTime) / 1000; // Converts the timestamp difference into seconds.
            // Saves this frame's time for the next update.
            previousTime = time; // Keeps the speed independent of frame rate.
            // Moves the message to the left.
            position -= speed * elapsed; // Applies the configured speed over elapsed time.
            // Measures one original message including its trailing space.
            const textWidth = text.getBoundingClientRect().width; // Gets the distance needed for a seamless repeat.
            // Resets the position when the original message has moved out of view.
            if (textWidth > 0 && Math.abs(position) >= textWidth) { // Guards against an unmeasured or empty message.
                // Advances the track by one message width.
                position += textWidth; // Continues the loop without an empty gap.
            } // Closes the position-reset condition.
            // Applies the updated horizontal position to the track.
            marquee.style.transform = `translateX(${position}px)`; // Moves both copies as one continuous strip.
            // Requests the next animation frame.
            window.requestAnimationFrame(animate); // Lets the browser schedule the following update efficiently.
        } // Closes the animation function.
        // Starts the marquee animation.
        window.requestAnimationFrame(animate); // Begins the frame-by-frame movement.
    } // Closes the original-message condition.
} // Closes the animation and motion-preference condition.
