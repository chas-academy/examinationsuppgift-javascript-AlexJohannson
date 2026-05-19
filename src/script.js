// Hämta element
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const incomeBtn = document.getElementById("incomeBtn");
const expenseBtn = document.getElementById("expenseBtn");
const incomeList = document.getElementById("incomeList");
const expenseList = document.getElementById("expenseList");
const balanceEl = document.getElementById("balance");

let balance = 0;

// Skapa ett felmeddelande-element
const errorMsg = document.createElement("p");
errorMsg.style.color = "red";
errorMsg.style.fontWeight = "bold";
errorMsg.style.marginTop = "0.5rem";
amountInput.parentElement.appendChild(errorMsg);

function showError(message) {
    errorMsg.textContent = message;
    setTimeout(() => {
        errorMsg.textContent = "";
    }, 3000);
}

function addTransaction(type) {
    const desc = descInput.value.trim();
    const amountValue = amountInput.value.trim();
    const amount = Number(amountValue);

    // Validering
    if (!desc || !amountValue) {
        showError("Fyll i både beskrivning och belopp!");
        return;
    }

    if (isNaN(amount)) {
        showError("Beloppet måste vara ett tal, inte text!");
        return;
    }

    if (amount <= 0) {
        showError("Beloppet måste vara större än noll!");
        return;
    }

    errorMsg.textContent = "";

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

    balanceEl.textContent = balance.toString();

    descInput.value = "";
    amountInput.value = "";
}

incomeBtn.addEventListener("click", () => addTransaction("income"));
expenseBtn.addEventListener("click", () => addTransaction("expense"));