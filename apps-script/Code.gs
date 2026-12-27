/**
 * Nhận hồ sơ ứng tuyển từ website -> ghi vào Google Sheet + lưu ảnh vào Google Drive.
 * Dán toàn bộ file này vào Extensions > Apps Script của Google Sheet (xem README.md).
 */
var SHEET_NAME = 'Hồ sơ';
var MAX_PER_HOUR = 40;   // tối đa số hồ sơ nhận mỗi giờ
var AVATAR_FOLDER_NAME = 'Điểm Khởi - Ảnh ứng viên';
var HEADERS = ['Mã hồ sơ', 'Thời gian', 'Họ tên', 'Vị trí', 'Số điện thoại', 'Số Zalo', 'Liên hệ ưu tiên', 'Thành phố',
  'Kinh nghiệm', 'Năng khiếu', 'TikTok', 'Ca làm', 'Nguồn', 'Ghi chú', 'Câu trả lời sàng lọc', 'Ảnh đại diện', 'Trạng thái', 'Người phụ trách', 'Ngày/năm sinh', 'Ngôn ngữ'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse(e.postData.contents);
    if (d.website) return out({ ok: true, id: 'DK-0' });           // bot điền ô ẩn -> bỏ qua
    if (!d.consent) return out({ ok: false, error: 'Cần đồng ý xử lý thông tin để gửi hồ sơ.' });
    var name = clean(d.name, 120);
    if (!name) return out({ ok: false, error: 'Vui lòng nhập họ tên.' });
    var phone = clean(d.phone, 40) || clean(d.zaloPhone, 40);
    if (!phone) return out({ ok: false, error: 'Vui lòng nhập số điện thoại.' });

    var props = PropertiesService.getScriptProperties();
    // Chống spam 1: Cloudflare Turnstile (chỉ kiểm tra nếu đã đặt TURNSTILE_SECRET trong Thuộc tính tập lệnh)
    var secret = props.getProperty('TURNSTILE_SECRET');
    if (secret && !verifyTurnstile(secret, d.turnstileToken)) return out({ ok: false, error: 'Không qua được bước kiểm tra chống spam. Vui lòng tải lại trang và thử lại.' });
    // Chống spam 2: giới hạn tốc độ (không cần cấu hình)
    var cache = CacheService.getScriptCache();
    var phoneKey = 'ph_' + phone.replace(/\D/g, '');
    if (cache.get(phoneKey)) return out({ ok: false, error: 'Số điện thoại này vừa gửi hồ sơ. Vui lòng chờ vài phút.' });
    var hour = 'hr_' + Utilities.formatDate(new Date(), 'GMT', 'yyyyMMddHH'), cnt = Number(cache.get(hour) || 0);
    if (cnt >= MAX_PER_HOUR) return out({ ok: false, error: 'Hệ thống đang nhận quá nhiều hồ sơ. Vui lòng thử lại sau ít phút.' });
    var sheet = getSheet();
    // chống gửi trùng khi bấm 2 lần
    var reqId = clean(d.requestId, 80);
    if (reqId) {
      var seen = props.getProperty('req_' + reqId);
      if (seen) return out({ ok: true, id: seen });
    }
    var n = Number(props.getProperty('seq') || 0) + 1; props.setProperty('seq', String(n));
    var id = 'DK-' + new Date().getFullYear() + '-' + ('0000' + n).slice(-4);
    if (reqId) props.setProperty('req_' + reqId, id);

    var avatarUrl = '';
    if (d.avatar && d.avatar.base64 && d.avatar.mime === 'image/jpeg' && d.avatar.base64.length < 600000) {
      var blob = Utilities.newBlob(Utilities.base64Decode(d.avatar.base64), 'image/jpeg', id + '.jpg');
      avatarUrl = getFolder().createFile(blob).getUrl();
    }
    cache.put(phoneKey, '1', 600); cache.put(hour, String(cnt + 1), 3600);
    sheet.appendRow([id, new Date(), name, clean(d.role, 40), phone, clean(d.zaloPhone, 40), clean(d.preferredContact, 40),
      clean(d.city, 100), clean(d.experience, 300), clean(d.talent, 500), clean(d.tiktok, 200), clean(d.shift, 100),
      clean(d.source, 120) || 'Website', clean(d.notes, 3000), clean(d.answersText, 4000), avatarUrl, 'Hồ sơ mới', '', clean(d.birth, 10), ({ vi: 'Tiếng Việt', en: 'English', zh: '中文' })[d.lang] || '']);
    // Gửi email báo hồ sơ mới (chỉ gửi nếu đã đặt NOTIFY_EMAIL trong Thuộc tính tập lệnh; lỗi gửi mail không làm hỏng việc nhận hồ sơ)
    try {
      var to = props.getProperty('NOTIFY_EMAIL');
      if (to) {
        MailApp.sendEmail({
          to: to,
          subject: 'Hồ sơ ứng tuyển mới: ' + name + ' (' + id + ')',
          body: 'Có hồ sơ mới trên website Điểm Khởi - SK\n\nMã: ' + id + '\nHọ tên: ' + name + '\nVị trí: ' + clean(d.role, 40) +
            '\nSố điện thoại: ' + phone + '\nTỉnh/thành: ' + clean(d.city, 100) + '\nNgày/năm sinh: ' + clean(d.birth, 10) +
            '\nNgôn ngữ: ' + (({ vi: 'Tiếng Việt', en: 'English', zh: '中文' })[d.lang] || '') +
            '\n\nXem đầy đủ trong Google Sheet: ' + SpreadsheetApp.getActive().getUrl()
        });
      }
    } catch (mailErr) {}
    return out({ ok: true, id: id });
  } catch (err) {
    return out({ ok: false, error: 'Lỗi máy chủ, vui lòng thử lại.' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() { return out({ ok: true, service: 'Điểm Khởi - nhận hồ sơ' }); }

function clean(v, max) {
  var s = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;   // chặn công thức độc hại trong Sheet
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function getSheet() {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SHEET_NAME);
  if (sh && sh.getLastColumn() < HEADERS.length) { sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold'); }  // bổ sung cột mới cho Sheet cũ
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(HEADERS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold'); }
  return sh;
}
function getFolder() {
  var it = DriveApp.getFoldersByName(AVATAR_FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(AVATAR_FOLDER_NAME);
}

function verifyTurnstile(secret, token) {
  if (!token) return false;
  try {
    var r = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'post', payload: { secret: secret, response: token }, muteHttpExceptions: true });
    return JSON.parse(r.getContentText()).success === true;
  } catch (e) { return false; }
}
