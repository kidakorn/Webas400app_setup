/**
 * api.js
 * -----------------------------------------------------------------
 * รวมฟังก์ชันเรียก IWS ทั้งหมดไว้ที่เดียว — ต้องโหลดหลัง config.js เสมอ
 * ปกติไม่ต้องแก้ไฟล์นี้ตอนขึ้น production แก้แค่ตอนมี endpoint ใหม่
 * -----------------------------------------------------------------
 */

function buildHeaders() {
  const headers = { "Content-Type": "application/json" };
  if (IWS_CONFIG.AUTH.enabled) {
    headers["Authorization"] =
      "Basic " + btoa(IWS_CONFIG.AUTH.username + ":" + IWS_CONFIG.AUTH.password);
  }
  return headers;
}

async function handleResponse(response) {
  const raw = await response.text();
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${raw}`);
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    throw new Error("Response is not valid JSON: " + raw);
  }
}

const IWS_API = {
  async getData() {
    const res = await fetch(IWS_CONFIG.BASE_URL + IWS_CONFIG.ENDPOINTS.GET_DATA, {
      method: "GET",
      headers: buildHeaders()
    });
    return handleResponse(res);
  },

  async addData(payload) {
    const res = await fetch(IWS_CONFIG.BASE_URL + IWS_CONFIG.ENDPOINTS.ADD_DATA, {
      method: "POST",
      headers: buildHeaders(),
      body: JSON.stringify(payload)
    });
    return handleResponse(res);
  },

  async updateData(payload) {
    const res = await fetch(IWS_CONFIG.BASE_URL + IWS_CONFIG.ENDPOINTS.UPDATE_DATA, {
      method: "PUT",
      headers: buildHeaders(),
      body: JSON.stringify(payload)
    });
    return handleResponse(res);
  },

  async deleteData(id) {
    const res = await fetch(IWS_CONFIG.BASE_URL + IWS_CONFIG.ENDPOINTS.DELETE_DATA, {
      method: "DELETE",
      headers: buildHeaders(),
      body: JSON.stringify({ id })
    });
    return handleResponse(res);
  }
};
