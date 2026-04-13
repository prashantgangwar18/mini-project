/* --- MOTIVATION PAGE LOGIC --- */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Motivation Page Loaded");
    
    showDailyQuote();
    highlightSidebar();
});

function showDailyQuote() {
    const quotes = [
        "Don't stop when you're tired. Stop when you're done!",
        "Your only limit is you.",
        "Push harder than yesterday!",
        "Success starts with self-discipline.",
        "Consistency is the key to progress."
    ];
    
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quoteElement = document.getElementById("daily-quote");
    
    // Safety Check: Pehle check karo ki element exist karta hai ya nahi
    if (quoteElement) {
        quoteElement.innerText = quotes[randomIndex];
    } else {
        console.error("Error: Element with id 'daily-quote' not found in HTML!");
    }
}

function addPoints(pts) {
    // Backend aane tak localStorage theek hai, par ye temporary hai
    let currentPoints = parseInt(localStorage.getItem("fitPoints") || 800); 
    let total = currentPoints + pts;
    
    localStorage.setItem("fitPoints", total);
    alert("🔥 Motivation Level Up! You earned " + pts + " Points");
    
    // Pro Tip: Yahan se point update hone ke baad leaderboard refresh hona chahiye
}

function saveVideo() {
    alert("⭐ Added to your Favorites!");
}

function playVideo(title) {
    alert("🎥 Now playing: " + title);
}

function highlightSidebar() {
    let links = document.querySelectorAll(".sidebar a");
    let currentPath = window.location.pathname; // URL se path nikalne ka sahi tarika

    links.forEach(link => {
        let linkPath = link.getAttribute("href");
        if (currentPath === linkPath || (currentPath === "/" && linkPath === "/")) {
            link.classList.add("active");
        }
    });
}

// Upload Workout (Gallery Open Logic)
function uploadWorkout() {
    let input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*,video/*';

    input.onchange = (e) => {
        let file = e.target.files[0];
        if (file) {
            alert("File Selected: " + file.name + "\nUploading and updating your rank...");
            
            // Points badhane ke liye
            let currentPoints = parseInt(localStorage.getItem("fitPoints") || 150);
            localStorage.setItem("fitPoints", currentPoints + 20);
            
            // UI update bina refresh ke
            updateMyRank(); 
        }
    };

    input.click();
}