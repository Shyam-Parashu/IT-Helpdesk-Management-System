
const createTicketBtn = document.getElementById("createTicketBtn");

createTicketBtn.addEventListener("click", function () {

    const subject = prompt("Enter your support issue:");

    if (subject === null || subject.trim() === "") {
        alert("Please enter a valid issue.");
        return;
    }

    const ticketList = document.getElementById("ticketList");

    const ticketId = "INC" + String(ticketList.rows.length + 1).padStart(3, "0");

    const newRow = ticketList.insertRow();

    newRow.insertCell(0).textContent = ticketId;
    newRow.insertCell(1).textContent = subject.trim();
    newRow.insertCell(2).textContent = "Open";

    alert("Your support ticket has been created!");
});
