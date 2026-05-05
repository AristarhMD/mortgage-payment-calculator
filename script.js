const formEl = document.querySelector(".form-container");
const amountEl = document.querySelector("#mortgage-amount");
const termEl = document.querySelector("#mortgage-term");
const rateEl = document.querySelector("#interest-rate");

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const rawData = new FormData(formEl);
  const data = Object.fromEntries(rawData.entries());

  for (const [key, value] of Object.entries(data)) {
    const validation = errorShowHandler(`#${key}`);
    if (validation) e.preventDefault();
  }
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
  const selectedEl = document.querySelector(`${el}`);
  const spanEl = selectedEl.nextElementSibling;
  const elParent = selectedEl.parentElement;
  const elError = elParent.nextElementSibling;
  let result;

  if (!selectedEl.checkValidity() || selectedEl.value.trim().length === 0) {
    result = true;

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
    result = false;

    elParent?.classList.contains("error")
      ? elParent?.classList.remove("error")
      : null;
    elError.classList.add("hidden");
  }

  console.log(`final result ${result}`);
  return result;
}
