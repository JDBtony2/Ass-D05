function calculateBMI() {
    // Get input values
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const name = document.getElementById('name').value;

    // Validate inputs
    if (!name || !weight || !height){
        document.getElementById('result').innerText = 'Please fill in all fields.';
        return;
    }
    if (height <= 0 || weight <= 0) {
        alert('Height and weight must be positive numbers.');
        return;
    }
    // Calculate BMI
    const bmi = weight / (height * height);
    const roundedBmi = bmi.toFixed(2);
    let status = '';

    // Determine BMI status
    if (bmi < 18.5) {
        status = 'Underweight';
    } else if (bmi <25) {
        status = 'Normal weight';
    } else {
        status = 'Overweight';
    }
    const highrisk = bmi >= 25 || weight > 90;
    // Display result
    document.getElementById('result').innerText = `
    ${name}
    BMI: ${roundedBmi} 
    Status: ${status}
    High Risk: ${highrisk ? 'Yes' : 'No'}
    `;
}
function reset() {
    document.getElementById('name').value = '';
    document.getElementById('weight').value = '';
    document.getElementById('height').value = '';
    document.getElementById('result').innerText = '';
}   
// Assigment request to console.log
//console.log("name:", name);
//console.log("Weight:", weight);
//console.log("Height:", height);
//console.log("BMI:", bmi.toFixed(2));
//console.log("Underweight:", bmi < 18.5);
//console.log("Normal weight:", bmi >= 18.5 && bmi < 25);
//console.log("Overweight:", bmi >= 25);
//console.log("High Risk:", highrisk);