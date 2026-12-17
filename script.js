
let vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];
let editingId = null;

// Save vehicles
function saveVehicles() {
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
}

// Navigation
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    document.querySelectorAll(".sidebar nav a").forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("onclick").includes(pageId)) {
            link.classList.add("active");
        }
    });

    if (pageId === "vehicles") {
        displayVehicles();
    }

    if (pageId === "add" && editingId === null) {
        resetForm();
    }
}

// Reset form
function resetForm() {
    document.getElementById("vehicleForm").reset();

    editingId = null;

    document.getElementById("formTitle").textContent = "Add New Vehicle";
    document.getElementById("saveButton").textContent = "Save Vehicle";
    document.getElementById("cancelButton").classList.add("hidden");
}

// Add or Update Vehicle
document.getElementById("vehicleForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const vehicle = {
        id: document.getElementById("vehicleId").value.trim(),
        name: document.getElementById("vehicleName").value.trim(),
        registration: document.getElementById("registration").value.trim(),
        brand: document.getElementById("brand").value.trim(),
        model: document.getElementById("model").value.trim(),
        type: document.getElementById("type").value,
        fuel: document.getElementById("fuel").value,
        year: document.getElementById("year").value,
        status: document.getElementById("status").value
    };

    // Check duplicate vehicle ID
    const duplicateId = vehicles.some(v =>
        v.id.toLowerCase() === vehicle.id.toLowerCase() &&
        v.id !== editingId
    );

    if (duplicateId) {
        alert("Vehicle ID already exists!");
        return;
    }

    // Check duplicate registration number
    const duplicateRegistration = vehicles.some(v =>
        v.registration.toLowerCase() === vehicle.registration.toLowerCase() &&
        v.id !== editingId
    );

    if (duplicateRegistration) {
        alert("Registration number already exists!");
        return;
    }

    if (editingId !== null) {
        const index = vehicles.findIndex(v => v.id === editingId);

        if (index !== -1) {
            vehicles[index] = vehicle;
        }

        alert("Vehicle updated successfully!");
    } else {
        vehicles.push(vehicle);
        alert("Vehicle added successfully!");
    }

    saveVehicles();
    resetForm();
    showPage("vehicles");
});

// Display Vehicles
function displayVehicles() {
    const vehicleList = document.getElementById("vehicleList");
    const searchValue = document.getElementById("search").value.toLowerCase();

    vehicleList.innerHTML = "";

    const filteredVehicles = vehicles.filter(vehicle =>
        vehicle.name.toLowerCase().includes(searchValue) ||
        vehicle.registration.toLowerCase().includes(searchValue)
    );

    if (filteredVehicles.length === 0) {
        vehicleList.textContent = "No vehicles found.";
        return;
    }

    filteredVehicles.forEach(vehicle => {
        const card = document.createElement("div");
        card.className = "vehicle-card";

        const title = document.createElement("h3");
        title.textContent = vehicle.name;
        card.appendChild(title);

        const fields = [
            ["Vehicle ID", vehicle.id],
            ["Registration", vehicle.registration],
            ["Brand", vehicle.brand],
            ["Model", vehicle.model],
            ["Type", vehicle.type],
            ["Fuel", vehicle.fuel],
            ["Year", vehicle.year],
            ["Status", vehicle.status]
        ];

        fields.forEach(([label, value]) => {
            const p = document.createElement("p");
            p.textContent = label + ": " + value;
            card.appendChild(p);
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editVehicle(vehicle.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteVehicle(vehicle.id);

        card.appendChild(editButton);
        card.appendChild(deleteButton);

        vehicleList.appendChild(card);
    });
}

// Search Vehicles
document.getElementById("search").addEventListener("input", displayVehicles);

// Edit Vehicle
function editVehicle(id) {
    const vehicle = vehicles.find(v => v.id === id);

    if (!vehicle) return;

    editingId = id;

    document.getElementById("vehicleId").value = vehicle.id;
    document.getElementById("vehicleName").value = vehicle.name;
    document.getElementById("registration").value = vehicle.registration;
    document.getElementById("brand").value = vehicle.brand;
    document.getElementById("model").value = vehicle.model;
    document.getElementById("type").value = vehicle.type;
    document.getElementById("fuel").value = vehicle.fuel;
    document.getElementById("year").value = vehicle.year;
    document.getElementById("status").value = vehicle.status;

    document.getElementById("formTitle").textContent = "Edit Vehicle";
    document.getElementById("saveButton").textContent = "Update Vehicle";
    document.getElementById("cancelButton").classList.remove("hidden");

    showPage("add");
}

// Cancel Editing
document.getElementById("cancelButton").addEventListener("click", function() {
    resetForm();
    showPage("vehicles");
});

// Delete Vehicle
function deleteVehicle(id) {
    const confirmDelete = confirm("Are you sure you want to delete this vehicle?");

    if (confirmDelete) {
        vehicles = vehicles.filter(vehicle => vehicle.id !== id);

        saveVehicles();
        displayVehicles();

        alert("Vehicle deleted successfully!");
    }
}

// Load saved vehicles
displayVehicles();
