const dollarInput = document.getElementById('dollar');
const ruble = document.getElementById('ruble');
const select = document.getElementById('select');


async function getCourse() {
  try {
    const currentCourse = await fetch('https://www.cbr-xml-daily.ru/daily_json.js');
    const { Valute } = await currentCourse.json();

    select.addEventListener("change", () => {
      if (dollarInput.value !== "") {
        if (select.value === "1") {
          ruble.value = (dollarInput.value * Valute.USD.Value).toFixed(2);
        } else if (select.value === "2") {
          ruble.value = (dollarInput.value * Valute.EUR.Value).toFixed(2);
        } else {
          ruble.value = (dollarInput.value * Valute.BYN.Value).toFixed(2);
        }
      }
    })


    dollarInput.addEventListener('input', (evt) => {
      if (evt.target.value !== "") {
        const inputValue = evt.target.value;
        if (select.value === "1") {
          ruble.value = (inputValue * Valute.USD.Value).toFixed(2);
        } else if (select.value === "2") {
          ruble.value = (inputValue * Valute.EUR.Value).toFixed(2);
        } else {
          ruble.value = (inputValue * Valute.BYN.Value).toFixed(2);
        }
      }
    })

    ruble.addEventListener('input', (evt) => {
      if (evt.target.value !== "") {
        const inputValue = evt.target.value;
        if (select.value === "1") {
          dollarInput.value = (inputValue / Valute.USD.Value).toFixed(2);
        } else if (select.value === "2") {
          dollarInput.value = (inputValue / Valute.EUR.Value).toFixed(2);
        } else {
          dollarInput.value = (inputValue / Valute.BYN.Value).toFixed(2);
        }
      }
    })



  } catch (e) {
    ruble.disabled = true;
    dollarInput.disabled = true;
    console.error(e.message);
  }
}


getCourse()