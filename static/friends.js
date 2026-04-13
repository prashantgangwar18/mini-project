/* --- FRIENDS PAGE LOGIC --- */

// 1. Page load hote hi data set karo
document.addEventListener("DOMContentLoaded", () => {
    console.log("Friends Page Ready");
    
    // LocalStorage se Amit ka data load karo taaki stats dikhein
    let points = localStorage.getItem("fitPoints") || 800;
    let streak = localStorage.getItem("fitStreak") || 15;

    if(document.getElementById("points-count")) {
        document.getElementById("points-count").innerText = points;
    }
    if(document.getElementById("streak-count")) {
        document.getElementById("streak-count").innerText = streak;
    }
});

// 2. Search Friend Logic (Filtering)
// Jab tum search bar mein type karoge, ye doston ko filter karega
function searchFriend() {
    let input = document.getElementById("friend-search").value.toLowerCase();
    let friendCards = document.querySelectorAll(".friend-card");

    friendCards.forEach(card => {
        let name = card.querySelector("h3").innerText.toLowerCase();
        
        // Agar naam match hota hai toh dikhao, nahi toh chhupa do
        if (name.includes(input)) {
            card.style.display = "flex"; // Kyunki card flexbox hai
        } else {
            card.style.display = "none";
        }
    });
}

// 3. Message Friend Function
function sendMessage(name) {
    alert("Opening chat with " + name + "... \n(Feature coming soon in next update!)");
}

// 4. Follow/Add Suggestion Logic
function followUser(name) {
    alert("Request sent to " + name + "! They will appear in your friends list once they accept.");
}

// 5. Upload Workout (Gallery Open Logic)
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

function profile() {
    alert("Redirecting to your personal profile...");
}