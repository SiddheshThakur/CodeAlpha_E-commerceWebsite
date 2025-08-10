// Array of all available images in the social folder
const socialImages = [
    'social/1742803762-653633-harsha-1.jpg',
    'social/67b79f45c708594c934c40ba_m7XBoVyV9r9q6KG-i3Mk6Ex_c4sq47DzSxMthbpk82Y.webp',
    'social/989cdafb1122686192f1aa5dcb93a434.jpg',
    'social/HD-wallpaper-anime-portrait-display-landscape.jpg',
    'social/beautiful-3vau5vtfa3qn7k8v.jpg',
    'social/beautiful-woman-white-summer-dress-walks-down-beautiful-beach-tropics-beautiful-woman-white-summer-dress-361009866.webp',
    'social/beautifull-hd-wallpaper-free-dawonlod.jpg',
    'social/beautifull-nature-national-park-possets-y-maladeta-pyrenees-spain-located-above-benasque-valley-near-town-benasque-217833941.webp',
    'social/glamor-closeup-portrait-beautiful-sexy-stylish-mode-sun-glasses-bright-colorful-lips-perfect-clean-skin-studio-37232425.webp',
    'social/illustration-of-cute-anime-girl-character-for-design-inspiration-vector.jpg',
    'social/images (1).jpg',
    'social/images.jpeg',
    'social/images.jpg',
    'social/istockphoto-1184906109-612x612.jpg',
    'social/istockphoto-871322970-612x612.jpg',
    'social/most_beautiful_places.jpg',
    'social/pexels-photo-1557652.jpeg',
    'social/portrait-beautiful-anime-girl-tiny-flowers-her-hair-anime-style-portrait-beautiful-anime-girl-tiny-flowers-372578045.webp',
    'social/premium_photo-1711434824963-ca894373272e.jpeg',
    'social/sssd.jpeg',
    'social/woman-8894656_1280.jpg'
];

// Cache for used images to avoid duplicates
const usedImages = new Set();

// Function to get a random image from the array
function getRandomImage() {
    // If all images have been used, reset the used images set
    if (usedImages.size >= socialImages.length) {
        usedImages.clear();
    }
    
    // Find an unused image
    let randomImage;
    do {
        const randomIndex = Math.floor(Math.random() * socialImages.length);
        randomImage = socialImages[randomIndex];
    } while (usedImages.has(randomImage));
    
    // Mark this image as used
    usedImages.add(randomImage);
    return randomImage;
}

// Function to replace all repeating images with random ones
function replaceRepeatingImages() {
    // First, handle the stories section specifically
    const storiesSection = document.querySelector('.stories');
    if (storiesSection) {
        const stories = storiesSection.querySelectorAll('.story');
        const usedStoryBackgrounds = new Set();
        
        // Process each story
        stories.forEach((story, index) => {
            // Get or create the story background
            let bg = story.querySelector('.story-bg');
            if (!bg) {
                bg = document.createElement('div');
                bg.className = 'story-bg';
                story.insertBefore(bg, story.firstChild);
            }
            
            // Get a unique background image
            let randomBg;
            do {
                randomBg = getRandomImage();
            } while (usedStoryBackgrounds.has(randomBg) && usedStoryBackgrounds.size < socialImages.length);
            
            // Set the background image
            bg.style.backgroundImage = `url('${randomBg}')`;
            usedStoryBackgrounds.add(randomBg);
            
            // Style the story
            story.style.position = 'relative';
            story.style.overflow = 'hidden';
            story.style.borderRadius = '1rem';
            story.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
            
            // Style the background
            bg.style.position = 'absolute';
            bg.style.top = '0';
            bg.style.left = '0';
            bg.style.width = '100%';
            bg.style.height = '100%';
            bg.style.backgroundSize = 'cover';
            bg.style.backgroundPosition = 'center';
            bg.style.filter = 'brightness(0.8)';
            bg.style.zIndex = '0';
            
            // Style the profile photo container
            const profilePhoto = story.querySelector('.profile-photo');
            if (profilePhoto) {
                profilePhoto.style.position = 'relative';
                profilePhoto.style.zIndex = '1';
                profilePhoto.style.border = '3px solid var(--color-white)';
                profilePhoto.style.borderRadius = '50%';
                profilePhoto.style.width = '3.5rem';
                profilePhoto.style.height = '3.5rem';
                profilePhoto.style.margin = '1rem auto 0.5rem';
                profilePhoto.style.overflow = 'hidden';
                
                // Make profile photo circular
                const profileImg = profilePhoto.querySelector('img');
                if (profileImg) {
                    profileImg.style.width = '100%';
                    profileImg.style.height = '100%';
                    profileImg.style.objectFit = 'cover';
                    profileImg.style.borderRadius = '50%';
                }
            }
            
            // Style the name
            const name = story.querySelector('.name');
            if (name) {
                name.style.position = 'relative';
                name.style.zIndex = '1';
                name.style.color = 'var(--color-white)';
                name.style.textAlign = 'center';
                name.style.marginTop = '0.5rem';
                name.style.fontWeight = '500';
                name.style.textShadow = '0 1px 2px rgba(0,0,0,0.5)';
            }
            
            // Add hover effect
            story.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
            story.addEventListener('mouseenter', () => {
                story.style.transform = 'translateY(-5px)';
                story.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
                bg.style.filter = 'brightness(1)';
            });
            story.addEventListener('mouseleave', () => {
                story.style.transform = 'translateY(0)';
                story.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                bg.style.filter = 'brightness(0.8)';
            });
        });
    }
    
    // Then handle the rest of the middle feed area
    const middleSection = document.querySelector('.middle');
    if (middleSection) {
        // Get all post containers in the middle section
        const posts = middleSection.querySelectorAll('.feed');
        
        posts.forEach(post => {
            // Replace post author avatar
            const authorAvatar = post.querySelector('.user img, .user .profile-photo img');
            if (authorAvatar) {
                authorAvatar.src = getRandomImage();
                authorAvatar.classList.add('user-profile');
            }
            
            // Replace post image
            const postImage = post.querySelector('.photo, .post-photo, img:not(.user img):not(.profile-photo img)');
            if (postImage && !postImage.closest('.user') && !postImage.closest('.profile-photo') && !postImage.closest('.liked-users')) {
                postImage.src = getRandomImage();
                postImage.classList.add('post-photo');
            }
            
            // Replace comment avatars
            const commentAvatars = post.querySelectorAll('.comment-avatar, .comment-user img');
            commentAvatars.forEach(avatar => {
                avatar.src = getRandomImage();
                avatar.classList.add('comment-avatar');
            });
            
            // Replace like avatars
            const likeAvatars = post.querySelectorAll('.liked-users img');
            likeAvatars.forEach(avatar => {
                avatar.src = getRandomImage();
                avatar.classList.add('like-avatar');
            });
        });
    }
    
    // Then handle the rest of the page
    const allImages = document.querySelectorAll('img');
    
    allImages.forEach(img => {
        const src = img.src.toLowerCase();
        
        // Skip if image is already from our social folder and has been processed
        if (src.includes('/social/')) {
            const imageName = src.split('/').pop();
            const fullPath = `social/${imageName}`;
            if (socialImages.includes(fullPath)) {
                usedImages.add(fullPath);
            }
            // Skip if already processed in the middle section
            if (img.closest('.middle') && (img.classList.contains('user-profile') || 
                                          img.classList.contains('post-photo') ||
                                          img.classList.contains('comment-avatar') ||
                                          img.classList.contains('like-avatar') ||
                                          img.classList.contains('story-avatar'))) {
                return;
            }
        }
        
        // Replace remaining images
        if (!img.src) return;
        
        if (img.classList.contains('user-profile') || 
            img.closest('.profile-photo') || 
            img.closest('.user') ||
            img.closest('.friend-request') ||
            img.closest('.request')) {
            img.src = getRandomImage();
            img.classList.add('user-profile');
        } else if (img.closest('.feed') || img.classList.contains('post-photo')) {
            img.src = getRandomImage();
            img.classList.add('post-photo');
        } else if (img.closest('.liked-users') || img.classList.contains('comment-avatar')) {
            img.src = getRandomImage();
            img.classList.add('comment-avatar');
        } else if (img.closest('.story')) {
            img.src = getRandomImage();
        } else if (img.closest('.right')) {
            img.src = getRandomImage();
        } else if (img.closest('body')) {
            // Catch any other images in the body
            img.src = getRandomImage();
        }
    });
    
    console.log('All images have been randomized!');
}

// Run the function when the page loads
window.addEventListener('DOMContentLoaded', replaceRepeatingImages);
