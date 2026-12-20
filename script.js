
document.getElementById("loginBtn").addEventListener("click", function() {
    alert("Welcome to Battle Arena! Login system coming soon.");
});

function showTournaments() {
    document.querySelector(".tournaments").scrollIntoView({
        behavior: "smooth"
    });
}

function joinTournament(name) {
    alert("You selected: " + name);
}

console.log("Battle Arena Loaded!");
