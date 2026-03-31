// 1. Project Filter Functionality
function filterProjects(category) {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach(card => {
        // Agar 'all' select hai ya category match karti hai
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block'; // Show card
            // Thora sa animation effect
            card.style.opacity = '0';
            setTimeout(() => { 
                card.style.transition = "opacity 0.3s ease";
                card.style.opacity = '1'; 
            }, 10);
        } else {
            card.style.display = 'none'; // Hide card
        }
    });

    // Active button style change
    const buttons = document.querySelectorAll('#projects button');
    buttons.forEach(btn => {
        btn.classList.remove('bg-green-500', 'text-black');
        // Check if button text matches the category
        if(btn.innerText.toLowerCase().includes(category)) {
            btn.classList.add('bg-green-500', 'text-black');
        }
    });
}

// 2. Smooth Scroll functionality (For Navigation)
document.querySelectorAll('nav a').forEach(item => {
    item.addEventListener('click', (e) => {
        // Agar link internal hai (# se shuru ho raha) to console dikhaye
        if(item.getAttribute('href').startsWith('#')) {
            console.log(`${item.innerText} section par scroll ho raha hai...`);
        }
    });
});

// 3. Email Button Functionality
const emailBtn = document.getElementById('sendEmailBtn');

if (emailBtn) {
    emailBtn.addEventListener('click', (e) => {
        // Log for checking
        console.log("Email app khul rahi hai...");
        
        // Optional: Alert dikhane ke liye niche wali line uncomment kar dein
        // alert('Opening your email app!');
    });
}