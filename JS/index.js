const amountInput = document.getElementById('amount'); 
const swichIcon = document.querySelector(".fa-solid");
const fromImageCountry = document.getElementById('fromImg');
const toImageCountry = document.getElementById('toImg');
const fromCountrySelection = document.getElementById('fromCountry');
const toCountrySelection = document.getElementById('toCountry');
const convertBtn = document.querySelector('.btn');
const result = document.querySelector('.result');

// fill select options
let selectOptions = ``;
for (let country in COUNTRY_NAMES) {
    let countryName = COUNTRY_NAMES[country];
    selectOptions += `<option value="${country}">${country} || ${countryName}</option>`;
}
fromCountrySelection.innerHTML = selectOptions;
toCountrySelection.innerHTML = selectOptions;

// show images
function showFromImg() {
    let fromCountryCode = fromCountrySelection.value.slice(0,2);
    fromImageCountry.src = `https://flagsapi.com/${fromCountryCode}/shiny/32.png`;
}
function showToImg() {
    let toCountryCode = toCountrySelection.value.slice(0,2);
    toImageCountry.src = `https://flagsapi.com/${toCountryCode}/shiny/32.png`;
}
fromCountrySelection.addEventListener('change',() => {
    // console.log(fromCountrySelection.value);
    showFromImg();
})
toCountrySelection.addEventListener('change',() => {
    // console.log(toCountrySelection.value);
    showToImg();
})

// swich between countries
swichIcon.addEventListener('click', () => {
    let fromContainer = fromCountrySelection.value;
    let toContainer = toCountrySelection.value;
    fromCountrySelection.value = toContainer;
    toCountrySelection.value = fromContainer;
    showFromImg();
    showToImg();
})

// show rate exchange
convertBtn.addEventListener('click' , () => {
    let fromCountry = fromCountrySelection.value;
    let toCountry = toCountrySelection.value;
    let amount = amountInput.value;
    fetch(`https://v6.exchangerate-api.com/v6/cfb901e6d514304ace187514/latest/${fromCountry}`)
    .then((res) => res.json())
    .then((data) => {
        // console.log(data.conversion_rates)
        const rateExchange = data.conversion_rates[toCountry];
        const resultOfConverted = amount * rateExchange;
        result.innerHTML = `${amount} ${fromCountry} = ${resultOfConverted} ${toCountry}`
    })
    .catch(() => {
        result.innerHTML = "Error in fetching Data";
    })
})



