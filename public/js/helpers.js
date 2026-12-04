// Ndihmese qe perdoren ne disa faqe

// 1. Shfaq mesazhin qe vjen nga serveri ne adrese: ?error=... ose ?success=...
const params = new URLSearchParams(window.location.search);
const messageBox = document.getElementById("message");

if (messageBox && params.get("error")) {
    messageBox.textContent = params.get("error");
    messageBox.className = "message error";
}

if (messageBox && params.get("success")) {
    messageBox.textContent = params.get("success");
    messageBox.className = "message success";
}

// 2. E ben tekstin te sigurt para se ta vendosim ne HTML
//    (p.sh. nese dikush shkruan <script> si emer)
function esc(text) {
    const div = document.createElement("div");
    div.textContent = text === null ? "" : text;
    return div.innerHTML.replace(/"/g, "&quot;");
}

// 3. Datat: jo ne te kaluaren, dhe kthimi te pakten nje dite pas marrjes
function linkDates(start, end) {
    const today = new Date().toLocaleDateString("sv-SE");   // p.sh. "2026-12-04"
    start.min = today;

    function update() {
        const next = new Date(start.value || today);
        next.setDate(next.getDate() + 1);
        end.min = next.toISOString().slice(0, 10);
    }

    start.addEventListener("change", update);
    update();
}

// 4. Nese te dhenat nuk vijne (p.sh. databaza eshte e ndalur), trego nje mesazh
window.addEventListener("unhandledrejection", () => {
    let box = messageBox;

    if (!box) {
        box = document.createElement("p");
        document.querySelector(".content, section .container").prepend(box);
    }

    box.textContent = "The data could not be loaded. Please refresh the page.";
    box.className = "message error";
});
