/* --- LEADERBOARD PAGE LOGIC --- */

// 1. Run when page loads
document.addEventListener("DOMContentLoaded", () => {
    console.log("Leaderboard Page Ready");
    
    // Load your current live data from memory
    updateMyRank();
    
    // Highlight the top performer
    highlightTopRank();
});

// 2. Update 'You' Row with real data
function updateMyRank() {
    // Get points and streak from LocalStorage
    let livePoints = localStorage.getItem("fitPoints") || 150;
    let liveStreak = localStorage.getItem("fitStreak") || 5;

    // Update the specific table cells for your name
    document.getElementById("my-points").innerText = livePoints;
    document.getElementById("my-streak").innerText = liveStreak;
}

// 3. Search logic to find users
function searchUser() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let rows = document.querySelectorAll("#leaderboard-table tbody tr");

    rows.forEach(row => {
        let name = row.cells[1].innerText.toLowerCase();
        
        // Simple filter: show row if name matches
        if (name.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

// 4. Highlight Rank 1 with special color
function highlightTopRank() {
    // Select the second row (Rank 1) because first row is header
    let topRow = document.querySelector("#leaderboard-table tbody tr:first-child");
    if (topRow) {
        topRow.style.borderLeft = "5px solid #ff5722";
    }
}

// 5. Refresh Button Function
function refreshLeaderboard() {
    alert("Updating latest scores...");
    location.reload(); // Simple page reload to get fresh storage data
}

// 6. Sidebar Active Link Highlight
let links = document.querySelectorAll(".sidebar a");
links.forEach(link => {
    if (window.location.href.includes(link.getAttribute("href"))) {
        link.classList.add("active");
    }
});

// 7. Upload Workout (Gallery Open Logic)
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