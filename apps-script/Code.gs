// Google Apps Script web app: receives ?temperature=..&humidity=.. and appends a row.
// Deploy: Deploy → New deployment → Web app · Execute as: Me · Who has access: Anyone.
// After editing, redeploy a new version or the web app keeps running the old code.

var SPREADSHEET_ID = "PUT_YOUR_SPREADSHEET_ID_HERE";

// Measuring range of the DHT22; anything outside it is not a real reading.
var TEMP_MIN = -40, TEMP_MAX = 80;
var HUMID_MIN = 0, HUMID_MAX = 100;

// Returns the parameter as a number, or null if it is missing, not a number or out of range.
function parseReading(text, min, max) {
  if (text === undefined || String(text).trim() === "") return null;
  var value = Number(text);
  return value >= min && value <= max ? value : null;
}

function doGet(e) {
  // Check first, so that opening the bare URL (or a crawler hitting it) adds no empty row.
  var temp = parseReading(e.parameter.temperature, TEMP_MIN, TEMP_MAX);
  var humid = parseReading(e.parameter.humidity, HUMID_MIN, HUMID_MAX);
  if (temp === null || humid === null) {
    return ContentService.createTextOutput("ERROR: missing or invalid temperature/humidity");
  }

  var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Temperature (°C)", "Humidity (%)"]);
  }

  sheet.appendRow([new Date(), temp, humid]);

  return ContentService.createTextOutput("OK: Temp=" + temp + " Humid=" + humid);
}
