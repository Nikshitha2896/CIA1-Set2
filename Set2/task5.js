// Task 5: Hospital Patient System — Check Patient Category using if...else if

// Declare patient's age
let patientAge = 15;

// Check the patient's category
if (patientAge < 13) {
    console.log("Category: Child");
} else if (patientAge >= 13 && patientAge < 60) {
    console.log("Category: Adult");
} else {
    console.log("Category: Senior Citizen");
}

/*
Sample Output:

Category: Adult
*/