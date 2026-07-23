// Task 13: Hospital Patient System — Display Patient Details Using JSON

// Create a patient object
let patient = {
    patientId: 101,
    patientName: "Rahul",
    age: 28,
    disease: "Fever"
};

// Convert the object into a JSON string
let patientJSON = JSON.stringify(patient);

// Display the JSON data
console.log("Patient Details in JSON Format:");
console.log(patientJSON);

/*
Sample Output:

Patient Details in JSON Format:
{"patientId":101,"patientName":"Rahul","age":28,"disease":"Fever"}
*/