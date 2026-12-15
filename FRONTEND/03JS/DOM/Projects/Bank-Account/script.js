function BankAccount(customerName, balance) {
    this.customerName = customerName;
    this.accountNumber = Date.now() + Math.floor(Math.random() * 1000);
    this.balance = Number(balance);

    this.deposit = function (amount) {
        this.balance += amount;
    };

    this.withdraw = function (amount) {
        if (amount > this.balance) {
            alert("Insufficient Balance!");
            return;
        }

        this.balance -= amount;
    };
}

const accountForm = document.getElementById("accountForm");
const customerName = document.getElementById("customerName");
const balance = document.getElementById("balance");
const accountsContainer = document.getElementById("accountsContainer");
const totalAccounts = document.getElementById("totalAccounts");
const totalBalance = document.getElementById("totalBalance");

let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
function saveData() {
    localStorage.setItem("accounts", JSON.stringify(accounts));
}
function updateSummary() {
    totalAccounts.innerText = accounts.length;
    let bankBalance = 0;
    accounts.forEach(account => {
        bankBalance += Number(account.balance);
    });
    totalBalance.innerText = bankBalance;
}
function renderAccounts() {
    accountsContainer.innerHTML = "";
    accounts.forEach((account, index) => {
        const card = document.createElement("div");
        card.classList.add("account-card");
        card.innerHTML = `
            <h3>👤 ${account.customerName}</h3>
            <p>
                <strong>Account No:</strong><br>
                <span class="account-number">
                    ${account.accountNumber}
                </span>
            </p>
            <p class="balance">
                ₹${account.balance}
            </p>
            <div class="button-group">
                <button class="deposit">
                    Deposit
                </button>
                <button class="withdraw">
                    Withdraw
                </button>
                <button class="delete">
                    Delete
                </button>
            </div>
        `;
        const depositBtn = card.querySelector(".deposit");
        depositBtn.addEventListener("click", () => {
            const amount = Number(prompt("Enter Deposit Amount"));
            if (amount > 0) {
                account.balance += amount;
                saveData();
                renderAccounts();
            }
        });
        const withdrawBtn = card.querySelector(".withdraw");
        withdrawBtn.addEventListener("click", () => {
            const amount = Number(prompt("Enter Withdraw Amount"));
            if (amount > account.balance) {
                alert("Insufficient Balance!");
                return;
            }
            if (amount > 0) {
                account.balance -= amount;
                saveData();
                renderAccounts();
            }
        });
        const deleteBtn = card.querySelector(".delete");
        deleteBtn.addEventListener("click", () => {
            if (confirm("Delete this account?")) {
                accounts.splice(index, 1);
                saveData();
                renderAccounts();
            }
        });
        accountsContainer.appendChild(card);
    });
    updateSummary();
}
accountForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = customerName.value.trim();
    const initialBalance = Number(balance.value);
    if (name === "" || initialBalance < 0) {
        alert("Enter Valid Details");
        return;

    }
    const account = new BankAccount(name, initialBalance);
    accounts.push(account);
    saveData();
    renderAccounts();
    accountForm.reset();

});
renderAccounts();