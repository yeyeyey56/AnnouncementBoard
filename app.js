document.getElementById("postBtn").addEventListener("click", postAnnouncement);

function postAnnouncement() {

    let message = document.getElementById("announcementInput").value.trim();

    if (message === "") {
        alert("Please type an announcement first.");
        return;
    }

    document.getElementById("outputBox").innerText =
        "📢 " + message;

    document.getElementById("announcementInput").value = "";
}