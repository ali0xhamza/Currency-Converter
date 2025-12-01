console.log("Currency Converter JS loaded");

const form = document.getElementById('converter-form');
const outputDiv = document.querySelector('.output tbody');

const populate = async (amount, baseCurrency) => {
    const apiKey = 'cur_live_7UStkUqQNBmahSoy8K635tE3Sjr5fK1UVPmVloZ2';
    const url = `https://api.currencyapi.com/v3/latest?apikey=${apiKey}&base_currency=${baseCurrency}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        let rows = "";
        for (let key of Object.keys(data.data)) {
            rows += `
                <tr>
                    <td>${key}</td>
                    <td>${data.data[key].code}</td>
                    <td>${Math.round(data.data[key].value * amount)}</td>
                </tr>
            `;
        }

        document.querySelector('.output').style.display = 'block';
        outputDiv.innerHTML = rows;
    } catch (error) {
        console.error("Error fetching data: ", error);
        alert("Failed to fetch currency data. Please try again later.");
    }
};

form.addEventListener('submit', e => {
    e.preventDefault();
    const amount = parseFloat(document.getElementById('quantity').value);
    const currency = document.getElementById('currency').value;
    if (!amount || amount <= 0) {
        alert("Please enter a valid amount");
        return;
    }
    populate(amount, currency);
});
