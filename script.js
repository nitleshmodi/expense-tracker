// Get DOM elements
const balance = document.getElementById('balance-amount');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Get transactions from localStorage, or set an empty array
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));

let transactions = localStorageTransactions !== null ? localStorageTransactions : [];

// Add new transaction
function addTransaction(e) {
    e.preventDefault(); // Stop form submission

    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please enter a description and amount.');
    } else {
        const transaction = {
            id: generateID(),
            text: text.value,
            amount: +amount.value // Convert string to number using unary plus operator
        };

        transactions.push(transaction);

        addTransactionDOM(transaction);

        updateValues();

        updateLocalStorage();

        text.value = '';
        amount.value = '';
    }
}

// Generate a random ID
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Add transactions to DOM list
function addTransactionDOM(transaction) {
    // Determine sign (+ or -)
    const sign = transaction.amount < 0 ? '-' : '+';

    const item = document.createElement('li');

    // Add class based on value (plus for income, minus for expense)
    item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

    // HTML structure for the list item
    item.innerHTML = `
        ${transaction.text} <span>${sign}₹${Math.abs(transaction.amount).toFixed(2)}</span>
        <button onclick="removeTransaction(${transaction.id})" class="delete-btn">x</button>
    `;

    list.appendChild(item);
}

// Update the balance, income, and expense totals
function updateValues() {
    // Get array of amounts
    const amounts = transactions.map(transaction => transaction.amount);

    // Calculate total balance
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    // Calculate total income (positive values)
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    // Calculate total expense (negative values)
    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
        -1 // Multiply by -1 to show expense as a positive number
    ).toFixed(2);

    // Update DOM elements
    balance.innerText = `₹${total}`;
    money_plus.innerText = `₹${income}`;
    money_minus.innerText = `₹${expense}`;
}

// Remove transaction by ID
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);

    updateLocalStorage();

    init(); // Re-initialize the UI
}

// Update local storage
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Initialize app
function init() {
    list.innerHTML = ''; // Clear the current list

    transactions.forEach(addTransactionDOM);
    updateValues();
}

// Event Listeners
form.addEventListener('submit', addTransaction);

// Start the application
init();