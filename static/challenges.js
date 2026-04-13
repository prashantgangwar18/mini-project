// 1. Run when page loads
document.addEventListener("DOMContentLoaded", () => {
    console.log("Challenges Page Ready");
    
    // Check if user has points in memory
    if(!localStorage.getItem("fitPoints")) {
        localStorage.setItem("fitPoints", 150); // Default points
    }
});

// 2. Join Challenge Function
function joinChallenge(taskName) {
    let points = parseInt(localStorage.getItem("fitPoints") || 150);
    let streak = parseInt(localStorage.getItem("fitStreak") || 5);

    // Point 2: Define rewards based on task
    let reward = 0;
    if (taskName === 'Push-Up Master') reward = 50;
    else if (taskName === 'Morning Run') reward = 100;
    else if (taskName === 'Yoga Peace') reward = 40;

    // Point 3: Update and Save
    let newPoints = points + reward;
    let newStreak = streak + 1;

    localStorage.setItem("fitPoints", newPoints);
    localStorage.setItem("fitStreak", newStreak);

    // Point 4: Show Success Message
    alert(`Success! Joined: ${taskName}\nReward: +${reward} Points 🏆\nStreak: ${newStreak} Days 🔥`);
}

// 3. Sidebar Active Link Logic
let links = document.querySelectorAll(".sidebar a");
links.forEach(btn => {
    if (window.location.href.includes(btn.getAttribute("href"))) {
        btn.classList.add("active");
    }
});

// 4. Upload Workout (Gallery Open Logic)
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

joinChallengeButtons = document.querySelectorAll(".join-btn");
joinChallengeButtons.forEach(button => {
    button.addEventListener("click", () => {
        let taskName = button.getAttribute("data-task");
        joinChallenge(taskName);
    });
});