// The backend serves the frontend on the same origin, so API requests need no CORS setup.
const apiStatus = document.getElementById("api-status");

function setApiStatus(message, isError) {
  apiStatus.textContent = message;
  apiStatus.dataset.error = String(isError);
}

async function requestApi(path, options) {
  const response = await fetch(path, {
    ...options,
    headers: {
      ...(options && options.headers),
      ...(options && options.body ? { "Content-Type": "application/json" } : {})
    }
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error || `The server returned HTTP ${response.status}.`);
  }
  return result;
}

const isWebPage = window.location.protocol === "http:" || window.location.protocol === "https:";
const backendReady = isWebPage
  ? requestApi("/api/health")
    .then(() => {
      setApiStatus("Backend connected. Radar, Jargon, and notebook data use the server.", false);
      return true;
    })
    .catch((error) => {
      console.info("Gurudev backend is unavailable; using built-in data and browser storage.", error);
      setApiStatus("Backend offline. Built-in data and browser-only notebook storage are in use.", true);
      return false;
    })
  : Promise.resolve().then(() => {
    setApiStatus("Backend offline. Open Gurudev at http://127.0.0.1:3000 for server-backed data.", true);
    return false;
  });

window.gurudevApi = {
  ready: backendReady,
  getRadar: () => requestApi("/api/radar"),
  getJargon: () => requestApi("/api/jargon"),
  getUpdates: () => requestApi("/api/updates"),
  refreshUpdates: () => requestApi("/api/updates/refresh", { method: "POST" }),
  getNotes: () => requestApi("/api/notes"),
  saveNotes: (notes) => requestApi("/api/notes", {
    method: "PUT",
    body: JSON.stringify(notes)
  }),
  setStatus: setApiStatus
};
