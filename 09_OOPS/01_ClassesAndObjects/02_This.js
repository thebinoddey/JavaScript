
// ==========================================
// 4. THIS KEYWORD
// ==========================================

const employee = {
    name: "Rahul",
    position: "Developer",
    showDetails() {
        return "Name: " + this.name + "\nPosition: " + this.position;
    }
};

function showThis() {
    document.getElementById("thisOutput").textContent = employee.showDetails();
}

