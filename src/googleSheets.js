// This file will interact with the Google Sheets API
const { google } = require('googleapis');

const sheets = google.sheets('v4');

module.exports = {
  async getSheetData(sheetId, range) {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range,
    });
    return response.data.values;
  },
};
