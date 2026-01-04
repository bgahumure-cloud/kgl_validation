// KGL Analytics & Reporting System - My version

// I made this array to store all the procurement records we have
let procurementRecords = [
  { id: 1001, dealerName: "James", produceType: "Beans", tonnageInKgs: 1200, costInUgx: 6000000, procurementDate: new Date("2026-01-01") },
  { id: 1002, dealerName: "Anna", produceType: "Maize", tonnageInKgs: 900, costInUgx: 4200000, procurementDate: new Date("2026-01-02") },
  { id: 1003, dealerName: "James", produceType: "G-nuts", tonnageInKgs: 1500, costInUgx: 10800000, procurementDate: new Date("2026-01-03") },
  { id: 1004, dealerName: "Peter", produceType: "Soybeans", tonnageInKgs: 1100, costInUgx: 6380000, procurementDate: new Date("2026-01-04") },
  { id: 1005, dealerName: "Mary", produceType: "Cow peas", tonnageInKgs: 800, costInUgx: 4800000, procurementDate: new Date("2026-01-05") },
  { id: 1006, dealerName: "Anna", produceType: "Beans", tonnageInKgs: 1300, costInUgx: 7150000, procurementDate: new Date("2026-01-06") }
];

// I want to know the cost per kg for each record, so I added a new property
let recordsWithCostPerKg = procurementRecords.map(r => {
  return {
    ...r,
    costPerKg: r.costInUgx / r.tonnageInKgs  // just dividing total cost by kg
  };
});
console.log("Records with costPerKg:", recordsWithCostPerKg);

// Only keeping records that meet the minimum tonnage of 1000kg
let validRecords = procurementRecords.filter(r => r.tonnageInKgs >= 1000);
console.log("Valid records (>=1000kg):", validRecords);
console.log("Number of valid records:", validRecords.length);

// Calculating total tonnage and total cost across all records
let totals = procurementRecords.reduce((acc, r) => {
  acc.totalTonnage += r.tonnageInKgs;
  acc.totalCost += r.costInUgx;
  return acc;
}, { totalTonnage: 0, totalCost: 0 });

console.log(`Total tonnage procured: ${totals.totalTonnage} kg`);
console.log(`Total cost of procurement: ${totals.totalCost} UgX`);

// Getting a list of all unique dealers, used Set for this
function getUniqueDealers(records) {
  let dealerSet = new Set(records.map(r => r.dealerName));
  return [...dealerSet]; // convert back to array so it's easier to use
}
console.log("Unique dealers:", getUniqueDealers(procurementRecords));

// Set up which roles are allowed to do procurement
let authorizedRoles = new Set(["Manager", "Director"]);

// function to check if a user is allowed to do procurement
function isAuthorizedForProcurement(userRole) {
  return authorizedRoles.has(userRole); // true or false
}

console.log("Manager authorized?", isAuthorizedForProcurement("Manager")); 
console.log("Sales Agent authorized?", isAuthorizedForProcurement("Sales Agent"));

// Prices for produce - using Map so I can easily get price by produce name
let kglPriceList = new Map([
  ["Beans", 5500],
  ["Grain Maize", 4800],
  ["Cow peas", 6000],
  ["G-nuts", 7200],
  ["Soybeans", 5800]
]);

// afunction to calculate the total sale amount for a produce
function calculateSaleTotal(produceName, tonnageInKgs) {
  let pricePerKg = kglPriceList.get(produceName);
  if (pricePerKg === undefined) return "Price not found"; // in case the produce is not in the Map
  return pricePerKg * tonnageInKgs;
}

console.log("Sale total for Beans, 200kg:", calculateSaleTotal("Beans", 200));
console.log("Sale total for Maize, 300kg:", calculateSaleTotal("Maize", 300));
console.log("Sale total for Unknown:", calculateSaleTotal("Tomatoes", 100)); // testing unknown produce

// a loop through the Map to print each produce and price, also find highest price
let highestPrice = 0;

for (let [produce, price] of kglPriceList) {
  console.log(`Produce: ${produce}, Price per Kg: ${price} UgX`);
  if (price > highestPrice) highestPrice = price;
}

console.log(`Highest price among produce: ${highestPrice} UgX`);
