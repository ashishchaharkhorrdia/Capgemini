//atm mechine
let cardvaild = true;
let bal = 5000;
let amt = 1000;
if (cardvaild === true) {
    if (amt <= bal) {
        console.log("Transaction successful");
        bal -= amt;
        console.log("Remaining balance: " + bal);
    } else {
        console.log("Insufficient balance");
    }
} else {
    console.log("Your card is not valid");
}