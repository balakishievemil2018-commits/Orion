/**
 * Orion — приём заявок в Google Таблицу
 * https://docs.google.com/spreadsheets/d/1QwZ802uhzK5TCTRAr6Tt6X-qECswAJ7nK7_Zdp47708/
 */

const SPREADSHEET_ID = '1QwZ802uhzK5TCTRAr6Tt6X-qECswAJ7nK7_Zdp47708'
const SHEET_NAME = 'Лист1'

function appendLead_(name, phone, comment) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME)
  const id = Utilities.getUuid()
  sheet.appendRow([id, name || '', phone || '', comment || ''])
  return id
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents)
    const id = appendLead_(body.name, body.phone, body.comment)
    return json_({ ok: true, id: id })
  } catch (err) {
    return json_({ ok: false, error: String(err) })
  }
}

function doGet(e) {
  try {
    const p = e.parameter || {}
    if (p.name || p.phone) {
      const id = appendLead_(p.name, p.phone, p.comment)
      return json_({ ok: true, id: id })
    }
    return json_({ ok: true, message: 'Orion lead endpoint ready' })
  } catch (err) {
    return json_({ ok: false, error: String(err) })
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
