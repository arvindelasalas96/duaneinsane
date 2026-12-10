/**
 * Duaneinsane booking CRM. Lives with the Google Sheet named in SHEET_ID.
 * doPost: the website's booking flow writes one row per inquiry and emails an alert.
 * doGet:  the website reads booked nights and public upcoming dates. Fees never leave the sheet.
 * Run setup() once after pasting. Settings live in the "Settings" tab.
 */
var SHEET_ID = '__SHEET_ID__';
var INQ = 'Inquiries', BOOK = 'Bookings', SET = 'Settings';
var INQ_HEAD = ['Received', 'Status', 'Service', 'Night', 'Event date', 'City', 'Set length', 'Project', 'Name', 'Contact', 'Quoted fee', 'Follow-up date', 'Notes', 'Source'];
var BOOK_HEAD = ['Date', 'Day', 'Location', 'Time', 'Duration', 'Inclusions', 'Gig Status', 'TF', 'TF Status', 'TF MOP', 'Notes', 'Show on site'];
var STATUSES = ['New', 'Replied', 'Quoted', 'Confirmed', 'Lost'];

function ss_() { return SpreadsheetApp.openById(SHEET_ID); }
function setting_(key, fallback) {
  var sh = ss_().getSheetByName(SET); if (!sh) return fallback;
  var rows = sh.getDataRange().getValues();
  for (var i = 0; i < rows.length; i++) if (String(rows[i][0]).trim() === key) return String(rows[i][1]).trim() || fallback;
  return fallback;
}

function setup() {
  var ss = ss_(); ss.rename('Duaneinsane Bookings CRM'); ss.setSpreadsheetTimeZone('Asia/Manila');
  var inq = ss.getSheetByName(INQ) || ss.insertSheet(INQ, 0);
  inq.getRange(1, 1, 1, INQ_HEAD.length).setValues([INQ_HEAD]).setFontWeight('bold').setBackground('#111111').setFontColor('#ffffff');
  inq.setFrozenRows(1);
  inq.getRange(2, 2, 999, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  inq.getRange(2, 1, 999, 1).setNumberFormat('yyyy-mm-dd hh:mm');
  inq.setColumnWidths(1, INQ_HEAD.length, 130); inq.setColumnWidth(8, 260); inq.setColumnWidth(13, 260);

  var bk = ss.getSheetByName(BOOK) || ss.insertSheet(BOOK, 1);
  bk.getRange(1, 1, 1, BOOK_HEAD.length).setValues([BOOK_HEAD]).setFontWeight('bold').setBackground('#111111').setFontColor('#ffffff');
  bk.setFrozenRows(1);
  bk.getRange(2, 1, 999, 1).setNumberFormat('mmmm d, yyyy');
  bk.getRange(2, 7, 999, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Booked', 'Done', 'Hold', 'Cancelled'], true).build());
  bk.getRange(2, 12, 999, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Yes', 'No'], true).build());
  if (bk.getLastRow() < 2) {
    var seed = [['2026-12-11', 'Ugly Duck'], ['2026-12-11', 'Bando'], ['2026-12-12', 'La Jefa, Bacolod'], ['2026-12-23', 'Shuffle, Hong Kong'], ['2026-12-24', 'Shuffle, Hong Kong'], ['2026-12-25', 'Shuffle, Hong Kong'], ['2026-12-26', 'Shuffle, Hong Kong'], ['2026-12-30', 'Bando, Makati']];
    var rows = seed.map(function (s) { var d = new Date(s[0] + 'T12:00:00+08:00'); return [d, Utilities.formatDate(d, 'Asia/Manila', 'EEEE'), s[1], '', '', '', 'Booked', '', '', '', 'From the old site schedule', 'Yes']; });
    bk.getRange(2, 1, rows.length, BOOK_HEAD.length).setValues(rows);
  }
  bk.setColumnWidths(1, BOOK_HEAD.length, 130);

  var st = ss.getSheetByName(SET) || ss.insertSheet(SET, 2);
  if (st.getLastRow() < 1) {
    st.getRange(1, 1, 5, 3).setValues([
      ['Alert email', Session.getEffectiveUser().getEmail(), 'Where new inquiry alerts go. Change to the booking inbox at handover.'],
      ['Auto reply', 'Off', 'On sends the booker a short confirmation when they gave an email address.'],
      ['Reply-to email', 'booking.duaneinsane@gmail.com', 'Shown to the booker as the address to reply to.'],
      ['Daily digest', 'On', 'Morning email listing inquiries still marked New after 24 hours.'],
      ['Site', 'https://duaneinsane.netlify.app', 'For reference.']
    ]);
    st.getRange(1, 1, 5, 1).setFontWeight('bold'); st.setColumnWidth(1, 140); st.setColumnWidth(2, 280); st.setColumnWidth(3, 520);
  }
  var blank = ss.getSheetByName('Sheet1'); if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);

  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onStatusEdit').forSpreadsheet(ss).onEdit().create();
  ScriptApp.newTrigger('dailyDigest').timeBased().atHour(9).everyDays(1).inTimezone('Asia/Manila').create();
  return 'setup done';
}

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};
    if (p['company-site']) return out_({ ok: true });            // spam trap filled in
    var name = String(p.name || '').trim().slice(0, 120), contact = String(p.contact || '').trim().slice(0, 160);
    if (!name || !contact) return out_({ ok: false, error: 'missing name or contact' });
    var clean = function (k, n) { return String(p[k] || '').trim().slice(0, n || 120); };
    var row = [new Date(), 'New', clean('service'), clean('night'), clean('date'), clean('city'), clean('set-length'), clean('project', 1500), name, contact, '', '', '', clean('source', 60) || 'Website'];
    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try { ss_().getSheetByName(INQ).appendRow(row); } finally { lock.releaseLock(); }
    alert_(row);
    if (setting_('Auto reply', 'Off') === 'On' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact)) {
      MailApp.sendEmail({ to: contact, replyTo: setting_('Reply-to email', ''), name: 'Duaneinsane Bookings', subject: 'We got your booking inquiry',
        body: 'Hi ' + name + ',\n\nThanks for reaching out about ' + (row[2] || 'a booking') + (row[4] ? ' on ' + row[4] : '') + '. Your inquiry is with the team and we will reply here soon.\n\nDuaneinsane Bookings' });
    }
    return out_({ ok: true });
  } catch (err) { return out_({ ok: false, error: String(err) }); }
}
function alert_(row) {
  var to = setting_('Alert email', ''); if (!to) return;
  var lines = INQ_HEAD.map(function (h, i) { return row[i] ? h + ': ' + (row[i] instanceof Date ? Utilities.formatDate(row[i], 'Asia/Manila', 'MMM d, yyyy h:mm a') : row[i]) : ''; }).filter(String);
  MailApp.sendEmail({ to: to, name: 'Duaneinsane site', subject: 'New inquiry: ' + (row[2] || 'Booking') + ' from ' + row[8] + (row[4] ? ' for ' + row[4] : ''),
    body: lines.join('\n') + '\n\nOpen the sheet: ' + ss_().getUrl() });
}

function doGet() {
  var sh = ss_().getSheetByName(BOOK), booked = [], upcoming = [];
  if (sh && sh.getLastRow() > 1) {
    var rows = sh.getRange(2, 1, sh.getLastRow() - 1, BOOK_HEAD.length).getValues(), today = Utilities.formatDate(new Date(), 'Asia/Manila', 'yyyy-MM-dd');
    rows.forEach(function (r) {
      if (!(r[0] instanceof Date)) return;
      var iso = Utilities.formatDate(r[0], 'Asia/Manila', 'yyyy-MM-dd'), status = String(r[6]).trim();
      if (status === 'Booked' || status === 'Done') { if (booked.indexOf(iso) < 0) booked.push(iso); }
      if (status === 'Booked' && iso >= today && String(r[11]).trim() === 'Yes' && r[2]) upcoming.push({ date: iso, when: Utilities.formatDate(r[0], 'Asia/Manila', 'MMM d'), where: String(r[2]) });
    });
  }
  booked.sort(); upcoming.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  return out_({ ok: true, booked: booked, upcoming: upcoming });
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Marking an inquiry Confirmed copies it into Bookings in the existing booking format. */
function onStatusEdit(e) {
  try {
    var r = e.range, sh = r.getSheet();
    if (sh.getName() !== INQ || r.getColumn() !== 2 || r.getRow() < 2 || String(e.value) !== 'Confirmed') return;
    var v = sh.getRange(r.getRow(), 1, 1, INQ_HEAD.length).getValues()[0];
    if (String(v[12]).indexOf('[in Bookings]') >= 0) return;
    var d = new Date(v[4]); var ok = !isNaN(d.getTime());
    ss_().getSheetByName(BOOK).appendRow([ok ? d : v[4], ok ? Utilities.formatDate(d, 'Asia/Manila', 'EEEE') : '', v[5], '', v[6], '', 'Booked', v[10], '', '', (v[2] + ' / ' + v[3] + ' / ' + v[8] + ' / ' + v[9]).replace(/ \/  \/ /g, ' / '), 'No']);
    sh.getRange(r.getRow(), 13).setValue((v[12] ? v[12] + ' ' : '') + '[in Bookings]');
  } catch (err) {}
}

function dailyDigest() {
  if (setting_('Daily digest', 'On') !== 'On') return;
  var to = setting_('Alert email', ''); if (!to) return;
  var sh = ss_().getSheetByName(INQ); if (!sh || sh.getLastRow() < 2) return;
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, INQ_HEAD.length).getValues(), cut = Date.now() - 24 * 3600 * 1000;
  var stale = rows.filter(function (r) { return r[1] === 'New' && r[0] instanceof Date && r[0].getTime() < cut; });
  if (!stale.length) return;
  MailApp.sendEmail({ to: to, name: 'Duaneinsane site', subject: stale.length + ' booking ' + (stale.length === 1 ? 'inquiry is' : 'inquiries are') + ' waiting for a reply',
    body: stale.map(function (r) { return Utilities.formatDate(r[0], 'Asia/Manila', 'MMM d') + ': ' + r[8] + ' (' + r[9] + '), ' + (r[2] || 'Booking') + (r[4] ? ', ' + r[4] : ''); }).join('\n') + '\n\nOpen the sheet: ' + ss_().getUrl() });
}
