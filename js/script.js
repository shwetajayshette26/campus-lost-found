
let items = JSON.parse(localStorage.getItem("campusItems")) || [];

const form = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");

function saveItems() {
    localStorage.setItem("campusItems", JSON.stringify(items));
}

function updateDashboard() {
    document.getElementById("lostCount").textContent =
        items.filter(item => item.type === "Lost" && !item.returned).length;

    document.getElementById("foundCount").textContent =
        items.filter(item => item.type === "Found" && !item.returned).length;

    document.getElementById("returnedCount").textContent =
        items.filter(item => item.returned).length;
}

function displayItems() {
    itemList.innerHTML = "";

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "item";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const type = document.createElement("p");
        type.textContent = "Type: " + item.type;

        const location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        const status = document.createElement("p");
        status.textContent = item.returned ? "Status: Returned" : "Status: Active";

        card.append(name, type, location, status);

        if (!item.returned) {
            const returnButton = document.createElement("button");
            returnButton.textContent = "Mark as Returned";
            returnButton.onclick = () => {
                item.returned = true;
                saveItems();
                displayItems();
            };
            card.appendChild(returnButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.marginLeft = "10px";
        deleteButton.style.background = "#dc2626";

        deleteButton.onclick = () => {
            items = items.filter(i => i.id !== item.id);
            saveItems();
            displayItems();
        };

        card.appendChild(deleteButton);
        itemList.appendChild(card);
    });

    updateDashboard();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("itemName").value.trim();
    const type = document.getElementById("itemType").value;
    const location = document.getElementById("itemLocation").value.trim();

    if (!name || !type || !location) {
        alert("Please fill all fields!");
        return;
    }

    const newItem = {
        id: Date.now(),
        name: name,
        type: type,
        location: location,
        returned: false
    };

    items.push(newItem);

    saveItems();
    displayItems();
    form.reset();

    alert("Item added successfully!");
});

displayItems();
