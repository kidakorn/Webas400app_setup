async function handleResponse(res) {
    const raw = await res.text();
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${raw}`);
    try { return JSON.parse(raw); }
    catch (e) { throw new Error("Response is not valid JSON: " + raw); }
}

const IWS_API = {
    async getData() {
        const res = await fetch(IWS_CONFIG.BASE_URL + IWS_CONFIG.ENDPOINTS.GET_DATA, {
            headers: { "Accept": "application/json" }
        });
        return handleResponse(res);
    }
};