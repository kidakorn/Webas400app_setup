/**
 * config.js
 * -----------------------------------------------------------------
 * ทำหน้าที่แทน .env — จุดเดียวที่แก้ตอนสลับ dev → production
 * -----------------------------------------------------------------
 */

const ENVIRONMENTS = {
  local: {
    BASE_URL: "/api/web/serveices"
  },
  production: {
    BASE_URL: "/api/web/serveices"   // 🔴 แก้ตรงนี้ถ้า path จริงตอนขึ้นระบบไม่เหมือน dev
  }
};

function detectEnvironment() {
  const host = window.location.hostname;
  return (host === "localhost" || host === "127.0.0.1") ? "local" : "production";
}

const CURRENT_ENV = detectEnvironment();

const IWS_CONFIG = {
  ENV: CURRENT_ENV,
  BASE_URL: ENVIRONMENTS[CURRENT_ENV].BASE_URL,

  // เพิ่ม endpoint ใหม่ตรงนี้ทุกครั้งที่แอดมิน deploy service เพิ่ม
  ENDPOINTS: {
    GET_DATA:    "/yourservice/GET_DATA",
    ADD_DATA:    "/yourservice/ADD_DATA",
    UPDATE_DATA: "/yourservice/UPDATE_DATA",
    DELETE_DATA: "/yourservice/DELETE_DATA"
  },

  // ถ้า IWS ต้อง Basic Auth ให้เปิดใช้ตรงนี้ (ดูคำเตือนเรื่อง credential ใน Setup Guide)
  AUTH: {
    enabled: false,   // 🔴 เปลี่ยนเป็น true ถ้าต้อง login
    username: "",
    password: ""
  }
};

console.log("[IWS_CONFIG] environment:", IWS_CONFIG.ENV, "| BASE_URL:", IWS_CONFIG.BASE_URL);
