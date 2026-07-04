const ENVIRONMENTS = {
    local: {
        BASE_URL: "/api/web/serveices"
    },
    production: {
        BASE_URL: "/api/web/serveices"   // 🔴 แก้ตรงนี้ตอนขึ้นจริงถ้า path ต่างจาก dev
    }
};

function detectEnvironment() {
    const host = window.location.hostname;
    return (host === "localhost" || host === "127.0.0.1") ? "local" : "production";
}

const IWS_CONFIG = {
    ENV: detectEnvironment(),
    BASE_URL: ENVIRONMENTS[detectEnvironment()].BASE_URL,
    ENDPOINTS: {
        GET_DATA: "/yourservice/GET_DATA"   // 🔴 แก้ path ให้ตรงกับที่แอดมิน deploy จริง
    }
};

console.log("[IWS_CONFIG]", IWS_CONFIG.ENV, IWS_CONFIG.BASE_URL);