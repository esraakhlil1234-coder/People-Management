const prompt = require("prompt-sync")();

let people = [];

// Add 10 People
function addPeople() {
    for (let i = 0; i < 10; i++) {
        console.log("\nEnter data for person " + (i + 1));

        let id = prompt("Enter ID: ");
        let firstName = prompt("Enter First Name: ");
        let lastName = prompt("Enter Last Name: ");
        let age = Number(prompt("Enter Age: "));
        let city = prompt("Enter City: ");

        let person = {
            id: id,
            firstName: firstName,
            lastName: lastName,
            age: age,
            city: city
        };

        people.push(person);
    }

    console.log("\n10 people added successfully!");
}

// View All People
function viewAllPeople() {
    if (people.length === 0) {
        console.log("No people found!");
        return;
    }

    console.log("\nAll People Data:");

    people.forEach(function(person) {
        console.log(person);
    });
}

// View Specific Person
function viewSpecificPerson() {
    let id = prompt("Enter person ID: ");

    let person = people.find(function(p) {
        return p.id === id;
    });

    if (person) {
        console.log("\nPerson Data:");
        console.log(person);
    } else {
        console.log("Person not found!");
    }
}

// Delete All People
function deleteAllPeople() {
    people = [];
    console.log("All people deleted successfully!");
}

// Delete Specific Person
function deleteSpecificPerson() {
    let id = prompt("Enter person ID to delete: ");

    let index = people.findIndex(function(p) {
        return p.id === id;
    });

    if (index !== -1) {
        people.splice(index, 1);
        console.log("Person deleted successfully!");
    } else {
        console.log("Person not found!");
    }
}

// View Full Name and City
function viewNamesAndCities() {
    if (people.length === 0) {
        console.log("No people found!");
        return;
    }

    console.log("\nFull Names and Cities:");

    people.forEach(function(person) {
        console.log(
            "Full Name: " + person.firstName + " " +
            person.lastName + " | City: " + person.city
        );
    });
}

// Main Menu
function mainMenu() {
    let choice;

    do {
        console.log("\n========== People Management System ==========");
        console.log("1. Add 10 People");
        console.log("2. View All People");
        console.log("3. View Specific Person");
        console.log("4. Delete All People");
        console.log("5. Delete Specific Person");
        console.log("6. View Full Names and Cities");
        console.log("7. Exit");

        choice = prompt("Enter your choice: ");

        switch (choice) {
            case "1":
                addPeople();
                break;

            case "2":
                viewAllPeople();
                break;

            case "3":
                viewSpecificPerson();
                break;

            case "4":
                deleteAllPeople();
                break;

            case "5":
                deleteSpecificPerson();
                break;

            case "6":
                viewNamesAndCities();
                break;

            case "7":
                console.log("Goodbye!");
                break;

            default:
                console.log("Invalid choice! Please try again.");
        }

    } while (choice !== "7");
}

// Run Program
mainMenu();