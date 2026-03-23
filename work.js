// Run using Node.js

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter student name: ", (name) => {
    readline.question("Enter number of registered units: ", (units) => {

        units = parseInt(units);

        let status;
        if (units > 7) {
            status = "Overload - Approval Required";
        } else {
            status = "Registration Accepted";
        }

        console.log(" Registration Summary ");
        console.log("Student Name:", name);
        console.log("Units Registered:", units);
        console.log("Status:", status);

        readline.close();
    });
});