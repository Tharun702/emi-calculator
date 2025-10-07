document.getElementById("calculateBtn").addEventListener("click", calculateEMI);

function calculateEMI() {
  const loanAmount = parseFloat(document.getElementById("loanAmount").value);
  const interestRate = parseFloat(document.getElementById("interestRate").value);
  const loanTenure = parseFloat(document.getElementById("loanTenure").value);

  if (isNaN(loanAmount) || isNaN(interestRate) || isNaN(loanTenure)) {
    alert("Please fill all fields correctly!");
    return;
  }

  const monthlyRate = interestRate / 12 / 100;
  const numberOfMonths = loanTenure * 12;

  const emi =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) /
    (Math.pow(1 + monthlyRate, numberOfMonths) - 1);

  const totalPayment = emi * numberOfMonths;
  const totalInterest = totalPayment - loanAmount;

  document.getElementById("emiValue").innerText = "₹" + emi.toFixed(2);
  document.getElementById("totalInterest").innerText = "₹" + totalInterest.toFixed(2);
  document.getElementById("totalPayment").innerText = "₹" + totalPayment.toFixed(2);
}
