const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const payPalBtn = document.getElementById("payPalBtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");


myCheckBox.onclick = function () {
  if (myCheckBox.checked) {
    subResult.textContent = `Thank you for signing up for our newsletter.`;
  }
};

mySubmit.onclick = function (){
      if (visaBtn.checked || masterCardBtn.checked || payPalBtn.checked) {
        paymentResult.textContent = `Thank you for your purchase.`;
      }

      else{
         paymentResult.textContent = `Please select a payment type.`;

      }
}
