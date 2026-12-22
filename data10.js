const fs = require("fs");

function getData() {
    if (!fs.existsSync("data10.json")) {
        fs.writeFileSync("data10.json", "[]");
    }

    const data = fs.readFileSync("data10.json").toString();

    return JSON.parse(data);
}

// Add Person
function addPerson(id, fname, lname, age, city) {

    const data = getData();

    const person = {
        id: id,
        fname: fname,
        lname: lname,
        age: age,
        city: city
    };

    const check = data.find((p) => p.id === id);

    if (check) {
        console.log("ID already exists!");
        return;
    }

    data.push(person);

    fs.writeFileSync("data10.json", JSON.stringify(data, null, 2));

    console.log("Person added successfully!");
}

// Delete Specific Person
function deleteData(id) {

    const data = getData();

    const newData = data.filter((p) => p.id !== id);

    if (data.length === newData.length) {
        console.log("Person not found!");
        return;
    }

    fs.writeFileSync("data10.json", JSON.stringify(newData, null, 2));

    console.log("Person deleted successfully!");
}

// Delete All People
function deleteAll() {

    fs.writeFileSync("data10.json", "[]");

    console.log("All people deleted successfully!");
}

// Read Specific Person
function readData(id) {

    const data = getData();

    const person = data.find((p) => p.id === id);

    if (person) {
        console.log(person);
    } else {
        console.log("Person not found!");
    }
}

// List All People
function listData() {

    const data = getData();

    if (data.length === 0) {
        console.log("No people found!");
        return;
    }

    console.log(data);
}

// View Full Names and Cities
function namesData() {

    const data = getData();

    if (data.length === 0) {
        console.log("No people found!");
        return;
    }

    data.forEach((person) => {
        console.log(
            "Full Name: " + person.fname + " " +
            person.lname + " | City: " + person.city
        );
    });
}

module.exports = {
    addPerson,
    deleteData,
    deleteAll,
    readData,
    listData,
    namesData
};