const yargs = require("yargs/yargs")(process.argv.slice(2));

const data10 = require("./data10");

// Add Command
yargs.command({
    command: "add",
    describe: "to add a person",

    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "string"
        },

        fname: {
            describe: "First Name",
            demandOption: true,
            type: "string"
        },

        lname: {
            describe: "Last Name",
            demandOption: true,
            type: "string"
        },

        age: {
            describe: "Age",
            demandOption: true,
            type: "number"
        },

        city: {
            describe: "City",
            demandOption: true,
            type: "string"
        }
    },

    handler: (x) => {
        data10.addPerson(
            x.id,
            x.fname,
            x.lname,
            x.age,
            x.city
        );
    }
});

// Delete Command
yargs.command({
    command: "delete",
    describe: "to delete a person",

    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "string"
        }
    },

    handler: (x) => {
        data10.deleteData(x.id);
    }
});

// Delete All Command
yargs.command({
    command: "deleteAll",
    describe: "to delete all people",

    handler: () => {
        data10.deleteAll();
    }
});

// Read Command
yargs.command({
    command: "read",
    describe: "to read a specific person",

    builder: {
        id: {
            describe: "Person ID",
            demandOption: true,
            type: "string"
        }
    },

    handler: (x) => {
        data10.readData(x.id);
    }
});

// List Command
yargs.command({
    command: "list",
    describe: "to list all people",

    handler: () => {
        data10.listData();
    }
});

// Names and Cities Command
yargs.command({
    command: "names",
    describe: "to display full names and cities",

    handler: () => {
        data10.namesData();
    }
});

yargs.parse();