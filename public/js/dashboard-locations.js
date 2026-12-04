// Lokacionet nga databaza

fetch("/api/locations")
    .then(response => response.json())
    .then(locations => {
        const rows = document.getElementById("location-rows");

        if (locations.length === 0) {
            rows.innerHTML = '<tr><td class="empty" colspan="6">No locations yet.</td></tr>';
            return;
        }

        let html = "";

        locations.forEach((l, i) => {
            html += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${esc(l.name)}</td>
                    <td>${esc(l.city)}</td>
                    <td>${esc(l.address || "-")}</td>
                    <td>${esc(l.phone || "-")}</td>
                    <td>
                        <a class="btn-small" href="dashboard-locations.html?id=${l.id}">Edit</a>
                        <form class="inline" method="post" action="/api/locations/${l.id}/delete"
                              onsubmit="return confirm('Delete this location?')">
                            <button class="btn-small btn-red" type="submit">Delete</button>
                        </form>
                    </td>
                </tr>`;
        });

        rows.innerHTML = html;

        // Edit: nese ka ?id= ne adrese, mbush formen me ate lokacion
        const chosen = locations.find(l => l.id === Number(params.get("id")));

        if (chosen) {
            const form = document.getElementById("location-form");
            document.getElementById("form-title").textContent = "Edit location";
            form.action = "/api/locations/" + chosen.id;
            form.elements.name.value = chosen.name;
            form.elements.city.value = chosen.city;
            form.elements.address.value = chosen.address || "";
            form.elements.phone.value = chosen.phone || "";
            form.scrollIntoView();
        }
    });
