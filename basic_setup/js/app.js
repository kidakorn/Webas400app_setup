/**
 * app.js
 * -----------------------------------------------------------------
 * ตรรกะหน้าจอทั้งหมด (UI logic) — render ตาราง, จัดการปุ่ม, สร้าง QR
 * แยกออกจาก config.js (ตั้งค่า) และ api.js (เรียก API) ตาม clean code
 * -----------------------------------------------------------------
 */

const statusEl = document.getElementById('statusBadge');

// ---- Mock data ตัวอย่าง (2-3 แถว) — ใช้ทดสอบ UI ก่อนต่อ IWS จริง ----
// แก้ field ให้ตรงกับของจริงที่จะดึงจาก AS400 ได้เลย โครงสร้างเดียวกับที่ getData() ควรจะคืนมา
const MOCK_DATA = [
    { OPERATOR_CODE: "OP1024", OPERATOR_NAME: "Somchai", PROCESS_CODE: "102", PROCESS_NAME: "WIRE BONDING" },
    { OPERATOR_CODE: "OP1025", OPERATOR_NAME: "Suda", PROCESS_CODE: "104", PROCESS_NAME: "MOLDING" },
    { OPERATOR_CODE: "OP1026", OPERATOR_NAME: "Anan", PROCESS_CODE: "202", PROCESS_NAME: "PLATING" }
];

function setStatus(state, text) {
    statusEl.className = 'status ' + state;
    statusEl.textContent = text;
}

function renderRows(rows) {
    const table = document.getElementById('dataTable');
    if (rows.length === 0 || Object.keys(rows[0] || {}).length === 0) {
        table.innerHTML = '<tr><td>ไม่พบข้อมูล</td></tr>';
        return;
    }
    const cols = Object.keys(rows[0]);
    let html = '<tr>' + cols.map(c => `<th>${c}</th>`).join('') + '<th>QR</th></tr>';
    rows.forEach(r => {
        html += '<tr>' + cols.map(c => `<td>${r[c]}</td>`).join('');
        // สมมติ column แรก (cols[0]) คือ identifier ที่จะเจนเป็น QR
        // ถ้าอยากใช้ field อื่น เปลี่ยน cols[0] ตรงนี้ได้เลย
        html += `<td><button onclick="showQR('${r[cols[0]]}', '${cols[0]}')">Generate QR</button></td></tr>`;
    });
    table.innerHTML = html;
}

function showQR(value, label) {
    document.getElementById('qrModal').style.display = 'flex';
    document.getElementById('qrLabel').textContent = label + ': ' + value;
    document.getElementById('qrcode').innerHTML = '';
    new QRCode(document.getElementById('qrcode'), {
        text: String(value),
        width: 180,
        height: 180
    });
}

function closeQR() {
    document.getElementById('qrModal').style.display = 'none';
}

async function loadData() {
    setStatus('pending', 'กำลังโหลด...');
    try {
        const data = await IWS_API.getData();
        const rows = Array.isArray(data) ? data : [data];
        renderRows(rows);
        setStatus('ok', 'โหลดสำเร็จ (จาก IWS จริง)');
    } catch (err) {
        setStatus('bad', 'ผิดพลาด');
        document.getElementById('dataTable').innerHTML = `<tr><td>Error: ${err.message}</td></tr>`;
    }
}

function loadMockData() {
    setStatus('preview', 'ใช้ Mock Data (ไม่ใช่ของจริง)');
    renderRows(MOCK_DATA);
}

document.getElementById('loadBtn').addEventListener('click', loadData);
document.getElementById('mockBtn').addEventListener('click', loadMockData);