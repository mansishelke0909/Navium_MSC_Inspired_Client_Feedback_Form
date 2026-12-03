NAVIUM MARITIME — CLIENT FEEDBACK FORM

WHAT'S INCLUDED
- index.html: the form structure
- styles.css: responsive corporate styling and animations
- script.js: multi-step flow, validation, ratings, local saving and JSON download
- google-apps-script.gs: optional Google Sheets receiver

RUN LOCALLY
1. Extract the ZIP.
2. Open index.html in Chrome, Edge, or Firefox.
3. Complete the form and submit.
4. Responses are saved in that browser's localStorage. Use the Download a copy button to export the latest response.

IMPORTANT ABOUT SAVING
Local browser storage is only on that device/browser. It is not a shared company response database.
For shared response collection, connect Google Sheets:
1. Create a Google Sheet.
2. Open Extensions > Apps Script.
3. Paste the contents of google-apps-script.gs and save.
4. Deploy it as a Web app. Choose the execution/access settings approved by your company.
5. Copy the deployed Web App URL.
6. Open script.js and replace the empty value in:
   const GOOGLE_SCRIPT_URL = '';
   with your URL.
7. Save and host the three website files on your approved company hosting.

SECURITY / PRIVACY
Do not collect confidential or sensitive information unless approved by your organisation.
Before publishing, ask your IT/admin team to review access settings and privacy requirements.
The internal-use-only corrective-action fields from the source document are intentionally not exposed to external clients.
