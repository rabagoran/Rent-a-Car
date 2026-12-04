// Klientet nga databaza

fetch("/api/clients")
    .then(response => response.json())
    .then(clients => {
        const rows = document.getElementById("client-rows");

        if (clients.length === 0) {
            rows.innerHTML = '<tr><td class="empty" colspan="7">No clients yet.</td></tr>';
            return;
        }

        let html = "";

        clients.forEach((c, i) => {
            html += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${esc(c.name)}</td>
                    <td>${esc(c.email)}</td>
                    <td>${esc(c.phone || "-")}</td>
                    <td>${c.reservations}</td>
                    <td>${c.joined}</td>
                    <td><button class="btn-small" onclick="resetPassword(${c.id})">Reset password</button></td>
                </tr>`;
        });

        rows.innerHTML = html;
    });

// Krijon fjalekalim te perkohshem dhe ia tregon adminit (vetem nje here)
function resetPassword(id) {
    if (!confirm("Create a new temporary password for this client?")) {
        return;
    }

    fetch("/api/clients/" + id + "/reset-password", { method: "POST" })
        .then(response => response.json())
        .then(data => {
            messageBox.textContent = "Temporary password: " + data.password +
                ". Give it to the client, who can change it after logging in.";
            messageBox.className = "message success";
        });
}
