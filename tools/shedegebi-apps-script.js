// 1. გახსენი ახალი Google Sheet.
// 2. Extensions → Apps Script.
// 3. ჩასვი ეს კოდი და შეინახე.
// 4. Deploy → New deployment → Web app.
//    Execute as: Me
//    Who has access: Anyone
// 5. დააკოპირე Web app URL და ჩასვი ardegebi-config.js ფაილში, sheetUrl-ის ადგილას.

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = sheet_();
    const first = String(data.first || "").trim();
    const last = String(data.last || "").trim();
    const stars = Number(data.stars || 0);
    const stations = Number(data.stations || 0);
    const updated = data.updated || new Date().toISOString();
    if (!first || !last) return json_({ ok: false });

    const rows = sheet.getDataRange().getValues();
    let found = 0;
    for (let i = 1; i < rows.length; i += 1) {
      if (String(rows[i][0]).trim() === first && String(rows[i][1]).trim() === last) {
        found = i + 1;
        break;
      }
    }
    if (!found) {
      sheet.appendRow([first, last, stars, stations, updated]);
    } else if (stars >= Number(rows[found - 1][2] || 0)) {
      sheet.getRange(found, 1, 1, 5).setValues([[first, last, stars, stations, updated]]);
    } else {
      sheet.getRange(found, 5).setValue(updated);
    }
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  const sheet = sheet_();
  const rows = sheet.getDataRange().getValues();
  const students = [];
  for (let i = 1; i < rows.length; i += 1) {
    if (!rows[i][0] && !rows[i][1]) continue;
    students.push({
      first: rows[i][0],
      last: rows[i][1],
      stars: Number(rows[i][2] || 0),
      stations: Number(rows[i][3] || 0),
      updated: rows[i][4],
    });
  }
  return json_({ students: students });
}

function sheet_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["სახელი", "გვარი", "ვარსკვლავი", "სადგური", "განახლება"]);
  }
  return sheet;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
