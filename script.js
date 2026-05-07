const clearBtn = document.querySelector(".clearBtn");
const formEl = document.querySelector(".form-container");
const amountEl = document.querySelector("#mortgage-amount");
const termEl = document.querySelector("#mortgage-term");
const rateEl = document.querySelector("#interest-rate");
const radioEls = document.querySelectorAll("input[name='mortgage-type']");
const repaymentRadioEl = document.querySelector("#repayment");

// Calculation elements
const emptyContainer = document.querySelector(".presentation");
const calculationContainer = document.querySelector(".calculation");
const monthlyRepaymentEl = document.querySelector(".monthly-repayment");
const monthlyTextEl = document.querySelector(".text-month");
const totalRepaymentEl = document.querySelector(".total-repayment");
const totalTextEl = document.querySelector(".text-total");

// General reset
resetForm();

radioEls.forEach((radio) => {
  radio.addEventListener("change", function () {
    radioEls.forEach((el) => el.parentElement.classList.remove("bg-lime/15"));

    if (this.checked) this.parentElement.classList.add("bg-lime/15");
  });
});

clearBtn.addEventListener("click", () => {
  resetForm();
});

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const rawData = new FormData(formEl);
  const data = Object.fromEntries(rawData.entries());
  let validation = [];

  for (const [key, value] of Object.entries(data)) {
    validation.push(errorShowHandler(`#${key}`));
    if (validation) e.preventDefault();
  }

  console.log(data);
  if (validation.includes("false")) return;

  const [repaymentMonth, repaymentTotal, interestMonth, interestTotal] =
    calculateData(data);

  if (data["mortgage-type"] === "repayment") {
    changeData(repaymentMonth, repaymentTotal);
  } else if (data["mortgage-type"] === "interest") {
    changeData(interestMonth, interestTotal, false);
  }
  toggleContainers();
});

amountEl.addEventListener("input", () => {
  errorShowHandler("#mortgage-amount");
});

termEl.addEventListener("input", () => {
  errorShowHandler("#mortgage-term");
});

rateEl.addEventListener("input", () => {
  errorShowHandler("#interest-rate");
});

function errorShowHandler(el) {
  if (el === "#mortgage-type") return true;
  const selectedEl = document.querySelector(`${el}`);
  const spanEl = selectedEl.nextElementSibling;
  const elParent = selectedEl.parentElement;
  const elError = elParent.nextElementSibling;
  let result;

  if (!selectedEl.checkValidity() || selectedEl.value.trim().length === 0) {
    result = false;

    !elParent?.classList.contains("error")
      ? elParent?.classList.add("error")
      : null;

    if (selectedEl.value.trim().length === 0) {
      elError.textContent = "This field is required";
    } else {
      elError.textContent = "This accept only numbers";
    }
    elError.classList.remove("hidden");
  } else {
    result = true;

    elParent?.classList.contains("error")
      ? elParent?.classList.remove("error")
      : null;
    elError.classList.add("hidden");
  }

  return result;
}

function calculateData(data) {
  console.log(data);
  const loan = Number(data["mortgage-amount"]);
  const rate = Number(data["interest-rate"]) / 100 / 12;
  const months = Number(data["mortgage-term"]) * 12;
  const coefficient = Math.pow(1 + rate, months);

  let monthlyPayment = loan * ((rate * coefficient) / (coefficient - 1));
  let totalRepayment = monthlyPayment * months;

  let montlyInterest = loan * rate;
  let totalInterest = totalRepayment - loan;

  monthlyPayment = numbetToText(monthlyPayment);
  totalRepayment = numbetToText(totalRepayment);

  montlyInterest = numbetToText(montlyInterest);
  totalInterest = numbetToText(totalInterest);

  console.log([monthlyPayment, totalRepayment, montlyInterest, totalInterest]);

  return [monthlyPayment, totalRepayment, montlyInterest, totalInterest];
}

function numbetToText(num) {
  return num.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function changeData(month, total, type = true) {
  console.log(month, total, type);
  if (type) {
    monthlyTextEl.textContent = "repayments";
    totalTextEl.textContent = "you'll repay";
  } else {
    monthlyTextEl.textContent = "interest";
    totalTextEl.textContent = "interest";
  }

  monthlyRepaymentEl.textContent = `£${month}`;
  totalRepaymentEl.textContent = `£${total}`;
}

function toggleContainers(showCalculation = true) {
  if (!showCalculation) {
    emptyContainer.classList.add("flex");
    emptyContainer.classList.remove("hidden");
    calculationContainer.classList.add("hidden");
    monthlyRepaymentEl.textContent = "---";
    totalRepaymentEl.textContent = "---";
    return;
  }

  emptyContainer.classList.remove("flex");
  emptyContainer.classList.add("hidden");
  calculationContainer.classList.remove("hidden");
}

function resetForm() {
  formEl.reset();
  repaymentRadioEl.checked = true;
  toggleContainers(false);
}
