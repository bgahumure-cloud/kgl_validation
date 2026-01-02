const companyName = "Karibu Groceries LTD";
const minimumTonnage = 1000;
const isOperational = true;

let managerName;
const closedBranches = null;

console.log(typeof companyName);
console.log(typeof minimumTonnage);
console.log(typeof isOperational);
console.log(typeof managerName);
console.log(typeof closedBranches);

// dealer name cleanup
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

function calculateProcurementCost(kg, price) {
  if (kg < 0 || price < 0) return "Invalid input";
  return kg * price;
}

const validateBuyerName = name => name.length >= 2;

function checkUserAuthorization(role) {
  switch (role) {
    case "Manager":
      return "procurement_and_sales";
    case "Sales Agent":
      return "sales_only";
    case "Director":
      return "view_only";
    default:
      return "unauthorized";
  }
}

function createSalesRecord(produce, kg, buyer, amount) {
  return {
    id: Math.floor(Math.random() * 9000) + 1000,
    produce,
    kg,
    buyer,
    amount,
    date: new Date(),
    credit: false
  };
}

let sale = createSalesRecord("Beans", 500, "John Doe", 250000);
sale.branch = "Maganjo";
sale.credit = true;
sale.dueDate = new Date("2026-02-01");

for (let key in sale) {
  console.log(key, sale[key]);
}

let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];
let total = 0;

for (let i = 0; i < weeklyTonnage.length; i++) {
  total += weeklyTonnage[i];
}

console.log("Total tonnage:", total);
console.log("Average:", total / weeklyTonnage.length);

let salesArray = [
  createSalesRecord("Beans", 200, "A", 100000),
  createSalesRecord("Maize", 300, "B", 150000),
  createSalesRecord("G-nuts", 100, "C", 90000),
  createSalesRecord("Soybeans", 400, "D", 300000),
  createSalesRecord("Cow peas", 250, "E", 180000)
];

salesArray[1].credit = true;
salesArray[3].credit = true;

let creditCount = 0;

for (let s of salesArray) {
  if (s.credit) creditCount++;
}

console.log("Credit sales:", creditCount);

let inventory = [
  { name: "Beans", tonnage: 500 },
  { name: "Maize", tonnage: 0 },
  { name: "G-nuts", tonnage: 300 }
];

for (let item of inventory) {
  if (item.tonnage === 0) {
    console.log(item.name + " is out of stock");
    break;
  }
}

let procurementRecords = [
  { dealer: "James", produce: "Beans", kg: 1200, cost: 6000000 },
  { dealer: "Anna", produce: "Maize", kg: 900, cost: 4200000 },
  { dealer: "James", produce: "G-nuts", kg: 1500, cost: 10800000 },
  { dealer: "Peter", produce: "Soybeans", kg: 1100, cost: 6380000 },
  { dealer: "Mary", produce: "Cow peas", kg: 800, cost: 4800000 },
  { dealer: "Anna", produce: "Beans", kg: 1300, cost: 7150000 }
];

let validRecords = procurementRecords.filter(r => r.kg >= 1000);
console.log(validRecords.length);

let totals = procurementRecords.reduce(
  (acc, r) => {
    acc.kg += r.kg;
    acc.cost += r.cost;
    return acc;
  },
  { kg: 0, cost: 0 }
);

console.log("Total kg:", totals.kg);
console.log("Total cost:", totals.cost);

let uniqueDealers = [...new Set(procurementRecords.map(r => r.dealer))];
console.log(uniqueDealers);

let priceList = new Map([
  ["Beans", 5500],
  ["Grain Maize", 4800],
  ["Cow peas", 6000],
  ["G-nuts", 7200],
  ["Soybeans", 5800]
]);

let highest = 0;

for (let [item, price] of priceList) {
  console.log(item, price);
  if (price > highest) highest = price;
}

console.log("Highest price:", highest);
