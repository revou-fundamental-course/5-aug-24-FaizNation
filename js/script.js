document.addEventListener("DOMContentLoaded", function () {
  const bmiForm = document.getElementById("bmiForm");
  const resetButton = document.getElementById("resetButton");
  const resultDiv = document.getElementById("result");
  const bmiValue = document.getElementById("bmiValue");
  const bmiCategory = document.getElementById("bmiCategory");
  const bmiProgress = document.getElementById("bmiProgress");

  bmiForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value) / 100; // convert cm to m

    if (weight && height) {
      const bmi = weight / (height * height);
      const roundedBmi = bmi.toFixed(1);

      bmiValue.textContent = roundedBmi;

      let category = "";
      let color = "";
      let progressWidth = 0;

      if (bmi < 18.5) {
        category = "Kekurangan berat badan";
        color = "text-red-600 bg-red-100";
        progressWidth = "25%";
        bmiProgress.className = "bmi-progress h-2.5 rounded-full bg-red-500";
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "Berat badan normal";
        color = "text-green-600 bg-green-100";
        progressWidth = "50%";
        bmiProgress.className = "bmi-progress h-2.5 rounded-full bg-green-500";
      } else if (bmi >= 25 && bmi <= 29.9) {
        category = "Kelebihan berat badan";
        color = "text-yellow-600 bg-yellow-100";
        progressWidth = "75%";
        bmiProgress.className = "bmi-progress h-2.5 rounded-full bg-yellow-500";
      } else {
        category = "Kegemukan (Obesitas)";
        color = "text-red-700 bg-red-100";
        progressWidth = "95%";
        bmiProgress.className = "bmi-progress h-2.5 rounded-full bg-red-700";
      }

      bmiCategory.textContent = category;
      bmiCategory.className = `text-lg font-semibold px-4 py-1 rounded-full ${color}`;
      bmiProgress.style.width = progressWidth;

      resultDiv.classList.remove("hidden");

      // Smooth scroll to results
      resultDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  resetButton.addEventListener("click", function () {
    bmiForm.reset();
    resultDiv.classList.add("hidden");
  });
});
