// Gallery hover effects with image cycling
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item:not(.clickable)');

    galleryItems.forEach(item => {
        const hoverImages = item.querySelectorAll('.hover-images img');
        let currentImageIndex = 0;
        let intervalId = null;

        // Generate random positions for hover images - more spread out
        const positions = [
            { top: '0%', left: '0%' },           // Top-left corner
            { top: '2%', right: '8%' },          // Top-right area
            { bottom: '0%', left: '5%' },        // Bottom-left corner
            { bottom: '8%', right: '0%' },       // Bottom-right corner
            { top: '15%', left: '2%' },          // Mid-left
            { top: '12%', right: '3%' },         // Mid-right
        ];

        // Shuffle positions for randomness
        const shuffledPositions = positions.sort(() => Math.random() - 0.5);

        // Assign random positions to hover images
        hoverImages.forEach((img, index) => {
            const pos = shuffledPositions[index % shuffledPositions.length];
            Object.assign(img.style, pos);

            // Add slight random rotation for more organic feel
            const randomRotation = (Math.random() - 0.5) * 10; // -5 to +5 degrees
            img.style.transform = `rotate(${randomRotation}deg) scale(0.8)`;
        });

        // Function to cycle through hover images
        function cycleImages() {
            // Remove active class from all hover images
            hoverImages.forEach(img => img.classList.remove('active'));

            // Add active class to current image
            if (hoverImages[currentImageIndex]) {
                hoverImages[currentImageIndex].classList.add('active');
            }

            // Move to next image
            currentImageIndex = (currentImageIndex + 1) % hoverImages.length;
        }

        // Mouse enter event - start hover effects
        item.addEventListener('mouseenter', function() {
            // Add hovered class for blur and tilt effect
            item.classList.add('hovered');

            // Start cycling through images
            currentImageIndex = 0;
            cycleImages();
            intervalId = setInterval(cycleImages, 800); // Change image every 800ms
        });

        // Mouse leave event - stop hover effects
        item.addEventListener('mouseleave', function() {
            // Remove hovered class
            item.classList.remove('hovered');

            // Stop cycling images
            clearInterval(intervalId);

            // Reset and hide all hover images
            hoverImages.forEach(img => img.classList.remove('active'));
            currentImageIndex = 0;
        });
    });

    // Mouse follower for clickable items
    const clickableItems = document.querySelectorAll('.gallery-item.clickable');

    clickableItems.forEach(item => {
        const clickText = item.querySelector('.click-text');

        item.addEventListener('mousemove', function(e) {
            clickText.style.left = e.clientX + 'px';
            clickText.style.top = e.clientY + 'px';
        });
    });

    console.log('Gallery hover effects initialized!');
});
