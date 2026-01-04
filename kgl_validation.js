// const is used because the bussiness name will not be changed
const companyName = "Karibu Groceries LTD";

// minimumTonnage is a rule given so it can not be changed
const minimumTonnage = 1000;

// const is used because the is fully opperating 
const isOperational = true;

// managerName may be assigned later, so let is used
let managerName;


const closedBranches = null;


/*
const is used to assign variables whose values will not change
when the code is running.
let is used to assign variables that may change
or have not yet been assigned a value.
*/

console.log(typeof companyName);
console.log(typeof minimumTonnage);
console.log(typeof isOperational);
console.log(typeof managerName);
console.log(typeof closedBranches);

let dealerName = " james BOND ";
dealerName = dealerName.trim().toLowerCase();

dealerName = dealerName
  .split(" ")
  .map(n => n.charAt(0).toUpperCase() + n.slice(1))
  .join(" ");

console.log("Dealer Name:", dealerName);

if (dealerName.length >= 2) {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}

let userRole = "Sales Agent";
let procurementTonnage = 1500;
let costInUgx = "50000";

if (userRole === "Sales Agent") {
  console.log("Sales agents cannot record procurement");
} else if (procurementTonnage < minimumTonnage) {
  console.log("Tonnage below minimum");
} else if (Number(costInUgx) < 10000) {
  console.log("Cost too low");
} else {
  console.log("Procurement allowed");
}

let isValidProcurement =
  procurementTonnage >= minimumTonnage && Number(costInUgx) >= 10000;

console.log(isValidProcurement ? "Procurement valid" : "Procurement invalid");

let produce = ["Beans", "Grain Maize", "Cow peas", "G-nuts", "Soybeans"];
produce.push("Green Peas");
produce.shift();

console.log(produce.includes("G-nuts"));
console.log(produce);
console.log("Produce count:", produce.length);

let branchProduce = ["Maize", "Beans"];
let allProduce = produce.concat(branchProduce);
console.log(allProduce);
