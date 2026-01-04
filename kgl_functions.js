// This function calculates the total procurement cost
// It returns "Invalid input" if the values are not numbers or are negative
function calculateProcurementCost(tonnageInKg, pricePerKg) {
  if (
    typeof tonnageInKg !== "number" ||
    typeof pricePerKg !== "number" ||
    tonnageInKg < 0 ||
    pricePerKg < 0
  ) {
    return "Invalid input";
  }
  return tonnageInKg * pricePerKg;
}

// Arrow function to check if a buyer name is valid
// The name must not be empty and must have at least 2 characters
const validateBuyerName = buyerName => buyerName && buyerName.length >= 2;

// This function checks what a user is allowed to do based on their role
function checkUserAuthorization(role) {
  switch (role) {
    case "Manager":
      return "procurement_and_sales";
    case "Sales Agent":
      return "sales_only";
    case "Director":
      return "view_aggregations";
    default:
      return "unauthorized";
  }
}

// This function creates and returns a sales record object
function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
  return {
    // Random ID between 1000 and 9999
    id: Math.floor(Math.random() * 9000) + 1000,

    produceName: produceName,
    tonnageInKgs: tonnage,
    buyerName: buyerName,
    amountPaid: amountPaid,

    // Current date of sale
    saleDate: new Date(),

    // Default value for credit sale
    isCreditSale: false
  };
}

// Creating a test sales record
let sale = createSalesRecord("Beans", 500, "John Doe", 250000);

// Adding and modifying properties
sale.branch = "Maganjo";            // added using dot notation
sale.isCreditSale = true;           // modified to true
sale["dueDate"] = new Date("2026-02-01"); // added using bracket notation

// Logging all property names in the sales record
console.log(Object.keys(sale));

// Looping through the object and logging each property and value
for (let key in sale) {
  console.log(`Property: ${key}, Value: ${sale[key]}`);
}

// Array of daily procurement tonnages for one week
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let totalTonnage = 0;

// Calculating total tonnage using a traditional for loop
for (let i = 0; i < weeklyTonnage.length; i++) {
  totalTonnage += weeklyTonnage[i];
}

// Calculating the average tonnage
let averageTonnage = totalTonnage / weeklyTonnage.length;

console.log(`Total tonnage: ${totalTonnage}`);
console.log(`Average daily tonnage: ${averageTonnage}`);

// Creating multiple sales records for testing credit sales
let salesArray = [
  createSalesRecord("Beans", 200, "A", 100000),
  createSalesRecord("Maize", 300, "B", 150000),
  createSalesRecord("G-nuts", 100, "C", 90000),
  createSalesRecord("Soybeans", 400, "D", 300000),
  createSalesRecord("Cow peas", 250, "E", 180000)
];

// Marking some sales as credit sales
salesArray[1].isCreditSale = true;
salesArray[3].isCreditSale = true;

let creditCount = 0;

// Counting only credit sales using for...of and continue
for (let saleRecord of salesArray) {
  if (!saleRecord.isCreditSale) continue;
  creditCount++;
}

console.log(`Total credit sales: ${creditCount}`);

// Inventory array for stock checking
let inventory = [
  { name: "Beans", tonnage: 500 },
  { name: "Maize", tonnage: 0 },
  { name: "G-nuts", tonnage: 300 }
];

// Checking for the first item that is out of stock
for (let item of inventory) {
  if (item.tonnage === 0) {
    console.log(`Manager Alert: ${item.name} is out of stock`);
    break;
  }
}
