// Optional Google Sheets receiver for the Navium feedback form.
// 1. Create a Google Sheet and open Extensions > Apps Script.
// 2. Paste this code and save.
// 3. Deploy > New deployment > Web app.
// 4. Execute as: Me. Who has access: Anyone (or your organisation's approved setting).
// 5. Copy the Web App URL into GOOGLE_SCRIPT_URL in script.js.
// Note: follow your organisation's IT/security policy before making a web app public.

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Responses')
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet('Responses');

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Submitted At','Respondent','Designation','Email','Company','Vessel',
      'Project Reference','Assigned Representative','Services','Other Service',
      'Responsiveness','Quotation','Communication','Timeliness',
      'Report Quality','Queries','Overall Satisfaction','Appreciated',
      'Improvements','Future Engagement'
    ]);
  }

  const ratings = data.ratings || [];
  sheet.appendRow([
    data.submittedAt || new Date(),
    data.respondent || '', data.designation || '', data.email || '',
    data.company || '', data.vessel || '', data.project || '',
    data.representative || '', (data.services || []).join(', '),
    data.otherService || '',
    ...ratings.map(r => r.rating),
    data.appreciated || '', data.improvements || '', data.future || ''
  ]);
  return ContentService.createTextOutput(JSON.stringify({status:'success'}))
    .setMimeType(ContentService.MimeType.JSON);
}
