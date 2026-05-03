var user: string = "Maaz";
var pin: string = "5566"; 
var balance: number = 15000;

function showMessage(msg: string) {
    document.getElementById("display-message")!.innerText = msg;
}


function atmLogin() {
   
    var inputName = (document.getElementById("username-input") as HTMLInputElement).value;
    var inputPin = (document.getElementById("pin-input") as HTMLInputElement).value;

    if (inputName === user && inputPin === pin) {
        document.getElementById("login-section")!.style.display = "none";
        document.getElementById("menu-section")!.style.display = "block";
        showMessage("Welcome, " + inputName + "!");
    } else {
        showMessage("Invalid Username or Pin!");
    }
}

function atmWithdraw() {
    var amountInput = (document.getElementById("amount-input") as HTMLInputElement).value;
    var money: number = Number(amountInput); 

    if (money > 0 && money <= balance) {
        balance = balance - money;
        showMessage("Success! Withdrawn: Rs." + money);
        
        document.getElementById("balance-display")!.innerText = "Rs. ***"; 
        (document.getElementById("amount-input") as HTMLInputElement).value = ""; 
    } else {
        showMessage("Insufficient Balance!");
    }
}

function atmCheckBalance() {
    document.getElementById("balance-display")!.innerText = "Rs. " + balance;
    showMessage("Here is your current balance.");
}

function atmLogout() {
    document.getElementById("login-section")!.style.display = "block";
    document.getElementById("menu-section")!.style.display = "none";
    
    (document.getElementById("username-input") as HTMLInputElement).value = "";
    (document.getElementById("pin-input") as HTMLInputElement).value = "";
    document.getElementById("balance-display")!.innerText = "Rs. ***";
    
    showMessage("Logged out successfully. Please login again.");
}