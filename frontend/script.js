
const createTicketBtn = document.getElementById("createTicketBtn");
const ticketList = document.getElementById("ticketList");
const searchInput = document.getElementById("searchInput");

// Create a new support ticket
createTicketBtn.addEventListener("click", function () {

    const subject = prompt("Enter your support issue:");

    if (subject === null || subject.trim() === "") {
        alert("Please enter a valid issue.");
        return;
    }

    const ticketId = "INC" + String(ticketList.rows.length + 1).padStart(3, "0");

    const newRow = ticketList.insertRow();

    newRow.insertCell(0).textContent = ticketId;
    newRow.insertCell(1).textContent = subject.trim();

    newRow.insertCell(2).innerHTML =
        '<span class="priority medium">Medium</span>';

    newRow.insertCell(3).innerHTML =
        '<span class="status open">Open</span>';

    updateStatistics();

    alert("Ticket " + ticketId + " created successfully!");
});

// Search tickets
searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    Array.from(ticketList.rows).forEach(function (row) {

        const ticketDetails = row.textContent.toLowerCase();

        row.style.display = ticketDetails.includes(searchText)
            ? ""
            : "none";

    });

});

// Update dashboard statistics
function updateStatistics() {

    const rows = Array.from(ticketList.rows);

    let open = 0;
    let progress = 0;
    let resolved = 0;

    rows.forEach(function (row) {

        const status = row.cells[3].textContent.trim();

        if (status === "Open") {
            open++;
        } else if (status === "In Progress") {
            progress++;
        } else if (status === "Resolved") {
            resolved++;
        }

    });

    document.getElementById("totalTickets").textContent = rows.length;
    document.getElementById("openTickets").textContent = open;
    document.getElementById("progressTickets").textContent = progress;
    document.getElementById("resolvedTickets").textContent = resolved;
}

// Initialize statistics
updateStatistics();
