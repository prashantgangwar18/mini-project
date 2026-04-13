/*HOME PAGE LOGIC */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Home Page Loaded");
    
    // Load saved data from Browser Memory (LocalStorage)
    loadUserData();
    
    // Highlight the active link in Sidebar
    highlightSidebar();
});

// 2. Load User Data (Streak & Points)
function loadUserData() {
    // Get data or set default values if empty
    let points = localStorage.getItem("fitPoints") || 150;
    let streak = localStorage.getItem("fitStreak") || 5;

    // Update the HTML text with these values
    document.getElementById("points-count").innerText = points;
    document.getElementById("streak-count").innerText = streak;
}

// 3. Like Post Logic (+1 Like & +5 Points)
function likePost() {
    let likeSpan = document.getElementById("like-count");
    let currentLikes = parseInt(likeSpan.innerText);
    
    // Increase like count on screen
    likeSpan.innerText = currentLikes + 1;
    
    // Reward user with 5 points
    addPoints(5);
    alert("Liked! You earned 5 Points 🏆");
}

// 4. Comment Logic (Validation + Points)
function postComment() {
    let commentBox = document.getElementById("comment-box");
    let text = commentBox.value.trim();

    // Point 2: Validation (Check if empty)
    if (text === "") {
        alert("Please write something first!");
        return;
    }

    alert("Comment Posted: " + text);
    commentBox.value = ""; // Clear the box
    addPoints(10); // Reward 10 points for engaging
}

// 5. Join Challenge (Update Streak)
function joinChallenge(taskName) {
    let currentStreak = parseInt(localStorage.getItem("fitStreak") || 5);
    let newStreak = currentStreak + 1;

    // Save new streak to memory
    localStorage.setItem("fitStreak", newStreak);
    document.getElementById("streak-count").innerText = newStreak;

    alert("Challenge Joined: " + taskName + ". Your Streak is now " + newStreak + "! 🔥");
}

// 6. Helper Function to Update Points
function addPoints(pts) {
    let currentPoints = parseInt(localStorage.getItem("fitPoints") || 150);
    let totalPoints = currentPoints + pts;

    // Save to LocalStorage
    localStorage.setItem("fitPoints", totalPoints);
    
    // Update UI
    document.getElementById("points-count").innerText = totalPoints;
}

// 7. Sidebar Highlight Logic
function highlightSidebar() {
    let links = document.querySelectorAll(".sidebar a");
    links.forEach(link => {
        if (window.location.href.includes(link.getAttribute("href"))) {
            link.classList.add("active");
        }
    });
}

// 8. Upload Button
function uploadWorkout() {
    let input = document.createElement('input');
    input.type = 'file';
    input.onchange = _ => {
        alert("Workout File Selected! Processing...");
    };
    input.click();
}


// 9. Share Button
function sharePost() {
    alert("Link copied! Share it with your friends.");
}