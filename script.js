const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const calculateBtn = document.getElementById("calculateBtn");
const resultDiv = document.getElementById("result");
const bmiValue = document.getElementById("bmiValue");
const bmiCategory = document.getElementById("bmiCategory");

function calculateBMI() {
  const weight = parseFloat(weightInput.value);
  const heightCm = parseFloat(heightInput.value);

  if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
    alert("Please enter valid weight and height.");
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  const roundedBMI = bmi.toFixed(1);

  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "#f39c12";
  } else if (bmi < 25) {
    category = "Normal";
    color = "#27ae60";
  } else if (bmi < 30) {
    category = "Overweight";
    color = "#e67e22";
  } else {
    category = "Obese";
    color = "#e74c3c";
  }

  bmiValue.textContent = `BMI: ${roundedBMI}`;
  bmiCategory.textContent = `Category: ${category}`;
  resultDiv.style.backgroundColor = color + "20";
  resultDiv.style.color = color;
  resultDiv.classList.remove("hidden");
}

calculateBtn.addEventListener("click", calculateBMI);
