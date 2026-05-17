// Hämta element
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const incomeBtn = document.getElementById("incomeBtn");
const expenseBtn = document.getElementById("expenseBtn");
const incomeList = document.getElementById("incomeList");
const expenseList = document.getElementById("expenseList");
const balanceEl = document.getElementById("balance");

let balance = 0;

// Funktion för att lägga till transaktion
function addTransaction(type) {
    const desc = descInput.value.trim();
    const amountValue = amountInput.value.trim();
    const amount = Number(amountValue);

    // Validering
    if (!desc || !amountValue || isNaN(amount)) {
        return;
    }

    const li = document.createElement("li");

    if (type === "income") {
        li.textContent = `${desc} - ${amount} kr (Inkomst)`;
        incomeList.appendChild(li);
        balance += amount;
    } else {
        li.textContent = `${desc} - ${amount} kr (Utgift)`;
        expenseList.appendChild(li);
        balance -= amount;
    }

    // Uppdatera saldo
    balanceEl.textContent = balance.toString();

    // Töm inputfält
    descInput.value = "";
    amountInput.value = "";
}

// Event Listeners
incomeBtn.addEventListener("click", () => addTransaction("income"));
expenseBtn.addEventListener("click", () => addTransaction("expense"));