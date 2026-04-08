// ==========================
// Part 1: Date Display
// ==========================
 
// get today's date
const today = new Date();
 
// months start at 0 so I have to add 1
const currentMonth = today.getMonth() + 1;
const currentDay = today.getDate();
const currentYear = today.getFullYear();
 
// pad with a 0 if it's a single digit
const month = currentMonth < 10 ? "0" + currentMonth : String(currentMonth);
const day = currentDay < 10 ? "0" + currentDay : String(currentDay);
 
// build the date string
const dateStr = "Today is " + month + "/" + day + "/" + currentYear;
 
// show it on the page
document.getElementById("dateOutput").textContent = dateStr;
 
 
// ==========================
// Part 2: Number Conversion
// ==========================
 
// four test values - two integers, one decimal, one bad string
const strFirst = "42";
const strDecimal = "19.75";
const strInvalid = "hello";
const strSecond = "100";
 
// convert strFirst and check it
const numFirst = Number(strFirst);
const isNanFirst = Number.isNaN(numFirst);
const isIntFirst = Number.isInteger(numFirst);
 
// if it came back NaN show an error, otherwise show it's valid
let msgFirst;
if (isNanFirst) {
  msgFirst = "Not a valid number.";
} else {
  msgFirst = "Valid number.";
}
 
const lineFirst = "Original: '" + strFirst + "' → Converted: " + numFirst +
  " → isNaN: " + isNanFirst + " → isInteger: " + isIntFirst + " — " + msgFirst;
 
// convert strDecimal and check it
const numDecimal = Number(strDecimal);
const isNanDecimal = Number.isNaN(numDecimal);
const isIntDecimal = Number.isInteger(numDecimal);
 
let msgDecimal;
if (isNanDecimal) {
  msgDecimal = "Not a valid number.";
} else {
  msgDecimal = "Valid number.";
}
 
const lineDecimal = "Original: '" + strDecimal + "' → Converted: " + numDecimal +
  " → isNaN: " + isNanDecimal + " → isInteger: " + isIntDecimal + " — " + msgDecimal;
 
// convert strInvalid and check it - this one should come back as NaN
const numInvalid = Number(strInvalid);
const isNanInvalid = Number.isNaN(numInvalid);
const isIntInvalid = Number.isInteger(numInvalid);
 
let msgInvalid;
if (isNanInvalid) {
  msgInvalid = "Not a valid number.";
} else {
  msgInvalid = "Valid number.";
}
 
const lineInvalid = "Original: '" + strInvalid + "' → Converted: " + numInvalid +
  " → isNaN: " + isNanInvalid + " → isInteger: " + isIntInvalid + " — " + msgInvalid;
 
// convert strSecond and check it
const numSecond = Number(strSecond);
const isNanSecond = Number.isNaN(numSecond);
const isIntSecond = Number.isInteger(numSecond);
 
let msgSecond;
if (isNanSecond) {
  msgSecond = "Not a valid number.";
} else {
  msgSecond = "Valid number.";
}
 
const lineSecond = "Original: '" + strSecond + "' → Converted: " + numSecond +
  " → isNaN: " + isNanSecond + " → isInteger: " + isIntSecond + " — " + msgSecond;
 
// join all four lines together and display them
const conversionOutput = lineFirst + "<br>" + lineDecimal + "<br>" + lineInvalid + "<br>" + lineSecond;
 
document.getElementById("numberConversionOutput").innerHTML = conversionOutput;
 
 
//==========================
// Part 3: Math & Formatting
//==========================
 
// price calculator values
const itemPrice = 49.99;
const taxRate = 0.08;      // 8%
const shippingCost = 5.75;
 
// add item + shipping for subtotal
const subtotal = itemPrice + shippingCost;
 
// multiply price by tax rate
const taxAmount = itemPrice * taxRate;
 
// add subtotal and tax to get the final total
const totalCost = subtotal + taxAmount;
 
// format everything to 2 decimal places
const formattedSubtotal = subtotal.toFixed(2);
const formattedTax = taxAmount.toFixed(2);
const formattedTotal = totalCost.toFixed(2);
 
// build the output string
let mathResults = "Item Price: $" + itemPrice.toFixed(2) + "<br>" +
  "Shipping Cost: $" + shippingCost.toFixed(2) + "<br>" +
  "Subtotal (item + shipping): $" + formattedSubtotal + "<br>" +
  "Tax (8%): $" + formattedTax + "<br>" +
  "Total Cost: $" + formattedTotal;
 
// ==========================
// Part 4: Conditionals
// ==========================
 
// check if total went over $50
let rewardMsg;
if (totalCost > 50) {
  rewardMsg = "Total is over $50.00 — you qualify for a $5 Rebate for your next purchase!";
} else {
  rewardMsg = "Total is $50.00 or under — no loyalty reward this time.";
}
 
// check if the tax came out to a whole number
let taxMsg;
if (Number.isInteger(taxAmount)) {
  taxMsg = "The tax amount is a whole number.";
} else {
  taxMsg = "The tax amount is not a whole number.";
}
 
// add the conditional messages to the output and display it
mathResults = mathResults + "<br>" + rewardMsg + "<br>" + taxMsg;
 
document.getElementById("mathOutput").innerHTML = mathResults;