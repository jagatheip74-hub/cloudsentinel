const icons = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  file: '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z"/><path d="M13 3v7h7M8 14h8M8 17h6"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/>',
  sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4"/>',
  sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14ZM5 3l.7 1.8L7.5 5.5l-1.8.7L5 8l-.7-1.8-1.8-.7 1.8-.7L5 3Z"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
  cloud: '<path d="M20 16.2A4.8 4.8 0 0 0 18 7h-1.3A7 7 0 0 0 3 10.5 4.5 4.5 0 0 0 4.5 19H18"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
  harddrive: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 14h18m-5 2h.01M7 16h.01"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  video: '<rect x="3" y="5" width="14" height="14" rx="2"/><path d="m17 10 4-3v10l-4-3"/>',
  archive: '<path d="M3 4h18v5H3zM5 9v11h14V9m-8 4h4"/>',
  document: '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z"/><path d="M13 3v7h7M8 14h8m-8 3h8"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.5-3"/>',
  plus: '<path d="M12 5v14m-7-7h14"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  folder: '<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};

const files = [
  { id: "f1", name: "Product-launch-final.mp4", kind: "video", size: 2.4, displaySize: "2.4 GB", modified: "Today", source: "Google Drive", duplicate: false },
  { id: "f2", name: "Family-vacation-2024.zip", kind: "archive", size: 1.8, displaySize: "1.8 GB", modified: "May 12, 2025", source: "OneDrive", duplicate: true },
  { id: "f3", name: "Studio-session-raw.mov", kind: "video", size: 1.2, displaySize: "1.2 GB", modified: "Apr 28, 2025", source: "Google Drive", duplicate: false },
  { id: "f4", name: "DSC_0482-original.jpg", kind: "image", size: 845, displaySize: "845 MB", modified: "Apr 22, 2025", source: "Google Drive", duplicate: true },
  { id: "f5", name: "Q4-campaign-assets.zip", kind: "archive", size: 712, displaySize: "712 MB", modified: "Mar 03, 2025", source: "OneDrive", duplicate: false },
  { id: "f6", name: "Workshop-recording.mp4", kind: "video", size: 654, displaySize: "654 MB", modified: "Feb 16, 2025", source: "Google Drive", duplicate: true },
  { id: "f7", name: "Brand-photography-library", kind: "folder", size: 512, displaySize: "512 MB", modified: "Jan 30, 2025", source: "OneDrive", duplicate: false },
  { id: "f8", name: "Annual-report-design.psd", kind: "document", size: 438, displaySize: "438 MB", modified: "Jan 11, 2025", source: "Google Drive", duplicate: false },
  { id: "f9", name: "Wedding-highlights-album", kind: "image", size: 386, displaySize: "386 MB", modified: "Dec 01, 2025", source: "Google Photos", duplicate: false },
  { id: "f10", name: "Mountain-trail-collection", kind: "image", size: 274, displaySize: "274 MB", modified: "Nov 18, 2025", source: "Google Photos", duplicate: false },
  { id: "f11", name: "iCloud-device-backup.zip", kind: "archive", size: 221, displaySize: "221 MB", modified: "Nov 29, 2025", source: "iCloud", duplicate: false },
  { id: "f12", name: "Shared-album-export.zip", kind: "archive", size: 198, displaySize: "198 MB", modified: "Oct 16, 2025", source: "iCloud", duplicate: false }
];

const duplicateGroups = [
  { id: "d1", name: "Family-vacation-2024.zip", info: "2 matching copies · Google Drive and OneDrive", size: "1.8 GB", count: 2, providers: ["Google Drive", "OneDrive"] },
  { id: "d2", name: "DSC_0482-original.jpg", info: "3 visually similar photos · Google Drive", size: "1.1 GB", count: 3, providers: ["Google Drive"] },
  { id: "d3", name: "Workshop-recording.mp4", info: "2 matching copies · Google Drive", size: "654 MB", count: 2, providers: ["Google Drive"] },
  { id: "d4", name: "Q1-presentation-final.pptx", info: "2 matching copies · OneDrive", size: "186 MB", count: 2, providers: ["OneDrive"] }
];

const sampleServers = [
  {
    id: "aws-dev-runner",
    name: "dev-runner-04",
    provider: "AWS",
    instanceType: "EC2 m6i.large",
    region: "us-east-1",
    environment: "Development",
    averageCpu: "1.9%",
    network: "220 MB",
    lastRequest: "22 days ago",
    monthlyCost: 54,
    potentialSavings: 54,
    recommendation: "Verify jobs, then consider scheduled stop",
    reason: "Low sample activity may indicate off-hours capacity, but confirm build schedules, owners, and dependencies first."
  },
  {
    id: "azure-analytics",
    name: "analytics-batch-02",
    provider: "Azure",
    instanceType: "Virtual Machine D4s v5",
    region: "eastus2",
    environment: "Batch",
    averageCpu: "0.4%",
    network: "18 MB",
    lastRequest: "19 days ago",
    monthlyCost: 86,
    potentialSavings: 86,
    recommendation: "Check for missed or scheduled batch jobs",
    reason: "The example has little recent activity. Review job history, queues, alerts, and the service owner before stopping it."
  },
  {
    id: "gcp-legacy-fileshare",
    name: "legacy-fileshare-01",
    provider: "GCP",
    instanceType: "Compute Engine n2-standard-4",
    region: "us-central1",
    environment: "Legacy file service",
    averageCpu: "6.1%",
    network: "2.8 GB",
    lastRequest: "26 days ago",
    monthlyCost: 206,
    potentialSavings: 72,
    recommendation: "Plan a verified file migration before retirement",
    reason: "The sample host stores 1.8 TB. Copy approved files and permissions, verify checksums, test restore and application access, then review retirement."
  },
  {
    id: "aws-prod-api",
    name: "prod-api-01",
    provider: "AWS",
    instanceType: "EC2 c6i.xlarge",
    region: "us-west-2",
    environment: "Production",
    averageCpu: "34.6%",
    network: "896 GB",
    lastRequest: "5 minutes ago",
    monthlyCost: 218,
    potentialSavings: 0,
    recommendation: "Keep running; recent production traffic is present",
    reason: "The example shows ongoing requests and network activity. Low cost savings are not worth risking an active production service."
  }
];

const providerMetrics = {
  "All Providers": { total: "2.00 TB", totalDetail: "2048 GB", accounts: 4, used: "1.67 TB", usedPercent: 83.6, available: "335.6 GB", freePercent: 16.4, fullDate: "July 2027", savings: "418.6 GB" },
  "Google Drive": { total: "1.00 TB", totalDetail: "1024 GB", accounts: 1, used: "842.6 GB", usedPercent: 82.3, available: "181.4 GB", freePercent: 17.7, fullDate: "August 2027", savings: "180.0 GB" },
  "Google Photos": { total: "200 GB", totalDetail: "200 GB", accounts: 1, used: "184 GB", usedPercent: 92, available: "16 GB", freePercent: 8, fullDate: "March 2027", savings: "126.0 GB" },
  OneDrive: { total: "700 GB", totalDetail: "700 GB", accounts: 1, used: "574.2 GB", usedPercent: 82, available: "125.8 GB", freePercent: 18, fullDate: "September 2027", savings: "95.0 GB" },
  iCloud: { total: "124 GB", totalDetail: "124 GB", accounts: 1, used: "111.6 GB", usedPercent: 90, available: "12.4 GB", freePercent: 10, fullDate: "February 2027", savings: "17.6 GB" }
};

const appState = {
  view: "overview",
  query: "",
  provider: "All Providers",
  lastSync: new Date(Date.now() - 2 * 60 * 1000),
  liveStorage: window.location.protocol === "file:" ? { mode: "demo", providers: [] } : { mode: "loading", providers: [] },
  liveError: "",
  selectedFiles: new Set(),
  dismissedDuplicates: new Set(),
  chartPeriod: "6 months",
  serverProvider: "All providers",
  serverScanned: false,
  serverReviews: {}
};

const viewTitles = {
  overview: ["Overview", "Your storage, under control.", "Here's the latest picture of your sample storage data."],
  files: ["Large files", "Find your space hogs.", "Review the largest files in the sample preview."],
  duplicates: ["Duplicates", "Spot the extra copies.", "Review possible duplicates before deciding what to keep."],
  forecast: ["Forecast", "Plan ahead with confidence.", "A simple estimate based on the storage trend in this sample dataset."],
  simulator: ["Savings simulator", "What if you made some room?", "Select files to estimate potential storage savings."],
  assistant: ["AI assistant", "A little help with your cloud.", "Ask a question about storage or try one of the prompts."],
  "server-cost": ["Server cost assistant", "Find idle capacity before it costs more.", "Review example usage signals and safer options. Nothing changes automatically."]
};

function icon(name, className = "") {
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.file}</svg>`;
}

function formatSyncTime(date) {
  const mins = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  if (mins < 1) return "just now";
  if (mins === 1) return "1 min ago";
  return `${mins} min ago`;
}

function formatDate(date) {
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function formatStorageBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB", "PB"];
  const unitIndex = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / (1024 ** unitIndex)).toFixed(unitIndex > 0 ? 2 : 0)} ${units[unitIndex]}`;
}

function providerRecord(id) {
  return appState.liveStorage.providers.find((provider) => provider.id === id);
}

function selectedQuotaProviders() {
  const google = providerRecord("googleDrive");
  const oneDrive = providerRecord("oneDrive");
  const connected = (record) => record && record.status === "connected" && record.quota;
  if (appState.provider === "All Providers") return [google, oneDrive].filter(connected);
  if (appState.provider === "Google Drive" || appState.provider === "Google Photos") return connected(google) ? [google] : [];
  if (appState.provider === "OneDrive") return connected(oneDrive) ? [oneDrive] : [];
  return [];
}

function dashboardMetrics() {
  if (appState.liveStorage.mode === "demo") return providerMetrics[appState.provider];
  if (appState.liveStorage.mode !== "live") return null;

  const providers = selectedQuotaProviders();
  if (!providers.length) return null;
  const usedBytes = providers.reduce((sum, provider) => sum + provider.quota.usedBytes, 0);
  const hasAllLimits = providers.every((provider) => Number.isFinite(provider.quota.totalBytes));
  const totalBytes = hasAllLimits ? providers.reduce((sum, provider) => sum + provider.quota.totalBytes, 0) : null;
  const providerAvailable = providers.map((provider) => {
    if (Number.isFinite(provider.quota.availableBytes)) return provider.quota.availableBytes;
    if (Number.isFinite(provider.quota.totalBytes)) return Math.max(0, provider.quota.totalBytes - provider.quota.usedBytes);
    return null;
  });
  const availableBytes = providerAvailable.every(Number.isFinite)
    ? providerAvailable.reduce((sum, available) => sum + available, 0)
    : null;
  const usedPercent = totalBytes > 0 ? Math.min(100, Math.round((usedBytes / totalBytes) * 1000) / 10) : null;
  const freePercent = totalBytes > 0 && availableBytes !== null
    ? Math.min(100, Math.round((availableBytes / totalBytes) * 1000) / 10)
    : null;
  return {
    total: formatStorageBytes(totalBytes),
    totalDetail: totalBytes === null ? "" : `${(totalBytes / (1024 ** 3)).toFixed(1)} GB`,
    accounts: providers.length,
    used: formatStorageBytes(usedBytes),
    usedPercent,
    available: formatStorageBytes(availableBytes),
    freePercent,
    fullDate: "Not estimated",
    savings: "—"
  };
}

function providerStatusMessage() {
  if (appState.liveStorage.mode === "demo") return "This preview uses sample values only; no cloud accounts are connected.";
  if (appState.liveStorage.mode === "loading") return "Checking connected cloud accounts…";
  if (appState.liveStorage.mode === "unavailable") return appState.liveError || "Live storage could not be loaded.";
  if (appState.provider === "iCloud") return providerRecord("icloud")?.message || "Live iCloud storage is not available through Apple's public APIs.";
  const relevantIds = appState.provider === "All Providers"
    ? ["googleDrive", "oneDrive"]
    : [appState.provider === "Google Drive" || appState.provider === "Google Photos" ? "googleDrive" : "oneDrive"];
  const records = relevantIds.map(providerRecord).filter(Boolean);
  const connected = records.filter((provider) => provider.status === "connected");
  const problem = records.find((provider) => provider.status === "error");
  if (problem) return problem.message;
  const unconfigured = records.some((provider) => provider.status === "not_configured");
  if (!connected.length) {
    if (appState.provider === "Google Photos") {
      return unconfigured
        ? "Configure Google OAuth to view shared Google Account quota. A separate complete Photos-only total is not available."
        : "Connect Google to view shared Google Account quota. A separate complete Photos-only total is not available.";
    }
    return unconfigured
      ? "Provider sign-in needs OAuth app credentials in the local .env file."
      : "No account is connected for this provider. Connect an account to see live quota.";
  }
  if (appState.provider === "Google Photos") {
    return providerRecord("googlePhotos")?.message || "Photos usage is included in shared Google Account quota and cannot be measured separately.";
  }
  if (appState.provider === "Google Drive") {
    return "Google's quota is shared across Drive, Photos, and Gmail. This value is the shared account total, not a Drive-only breakdown.";
  }
  const failed = records.find((provider) => provider.status === "error");
  return `Live quota data checked ${formatSyncTime(appState.lastSync)}.${failed ? ` ${failed.label} needs attention.` : ""} File lists, recommendations, and history remain sample data.`;
}

function filteredFiles() {
  const query = appState.query.trim().toLowerCase();
  return files.filter((file) => {
    const matchesProvider = appState.provider === "All Providers" || file.source === appState.provider;
    const matchesQuery = !query || `${file.name} ${file.source} ${file.kind}`.toLowerCase().includes(query);
    return matchesProvider && matchesQuery;
  });
}

function fileIcon(file) {
  const type = file.kind === "folder" ? "folder" : file.kind === "video" ? "video" : file.kind === "image" ? "image" : file.kind === "archive" ? "archive" : "document";
  return `<span class="file-type-icon ${file.kind}">${icon(type)}</span>`;
}

function sourceMarkup(source) {
  const oneDrive = source === "OneDrive";
  return `<span class="source-pill ${oneDrive ? "onedrive" : ""}"><i></i>${source}</span>`;
}

function fileTable(items, options = {}) {
  const { selectable = false, actions = false } = options;
  if (!items.length) return `<div class="empty-state">No files match your search. Try another name or clear the search.</div>`;
  const rows = items.map((file) => `
    <tr>
      ${selectable ? `<td><input class="file-check" type="checkbox" data-select-file="${file.id}" aria-label="Select ${file.name}" ${appState.selectedFiles.has(file.id) ? "checked" : ""}></td>` : ""}
      <td><div class="file-cell">${fileIcon(file)}<span class="file-name-wrap">${file.name}<small>${file.kind === "folder" ? "Folder" : file.kind[0].toUpperCase() + file.kind.slice(1)}</small></span></div></td>
      <td class="file-size">${file.displaySize}</td>
      <td>${file.modified}</td>
      <td>${sourceMarkup(file.source)}</td>
      ${actions ? `<td><button class="file-actions" type="button" data-action="file-info" data-file="${file.id}" aria-label="File details for ${file.name}">•••</button></td>` : ""}
    </tr>`).join("");
  return `<div class="table-wrap"><table class="files-table"><thead><tr>${selectable ? "<th><input class=\"file-check\" id=\"select-all-files\" type=\"checkbox\" aria-label=\"Select all files\"></th>" : ""}<th>FILE NAME</th><th>SIZE</th><th>LAST MODIFIED</th><th>STORAGE</th>${actions ? "<th></th>" : ""}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function chartSvg(isForecast = false) {
  const allValues = [48, 47, 53, 55, 58, 60, 63, 66, 70, 72, 76, 80];
  const values = isForecast || appState.chartPeriod === "12 months" ? allValues : allValues.slice(-6);
  const width = 560;
  const height = 145;
  const left = 34;
  const right = 550;
  const bottom = 119;
  const point = (value, index) => {
    const x = left + index * ((right - left) / (values.length - 1));
    const y = bottom - (value - 40) * 2.15;
    return [x, y];
  };
  const observedCount = values.length === 6 ? 4 : 9;
  const past = values.slice(0, observedCount);
  const pastPoints = past.map((value, index) => point(value, index));
  const fullPoints = values.map((value, index) => point(value, index));
  const path = (points) => points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const areaPath = `${path(pastPoints)} L${pastPoints[pastPoints.length - 1][0]} ${bottom} L${left} ${bottom} Z`;
  const forecastPoints = [fullPoints[observedCount - 1], ...fullPoints.slice(observedCount)];
  const xLabels = values.length === 6 ? ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"] : ["Jan", "Mar", "May", "Jul", "Sep", "Nov"];
  const labelPositions = xLabels.map((_, index) => left + index * ((right - left) / (xLabels.length - 1)));
  return `<svg class="usage-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${isForecast ? "Illustrative storage capacity forecast chart" : `Illustrative cloud storage usage over ${appState.chartPeriod}`}">
    <defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#98cdaa" stop-opacity=".35"/><stop offset="100%" stop-color="#98cdaa" stop-opacity=".02"/></linearGradient></defs>
    <line class="chart-grid" x1="${left}" y1="18" x2="${right}" y2="18"/><line class="chart-grid" x1="${left}" y1="53" x2="${right}" y2="53"/><line class="chart-grid" x1="${left}" y1="88" x2="${right}" y2="88"/><line class="chart-grid" x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}"/>
    <text class="chart-label" x="0" y="21">1 TB</text><text class="chart-label" x="0" y="56">750</text><text class="chart-label" x="0" y="91">500</text><text class="chart-label" x="0" y="122">250</text>
    <path class="chart-area" d="${areaPath}"/><path class="chart-line" d="${path(pastPoints)}"/><path class="chart-forecast" d="${path(forecastPoints)}"/>
    <circle class="chart-dot" cx="${pastPoints[pastPoints.length - 1][0]}" cy="${pastPoints[pastPoints.length - 1][1]}" r="3.5"/>
    ${xLabels.map((label, index) => `<text class="chart-label" x="${labelPositions[index]}" y="139" text-anchor="${index === 0 ? "start" : index === xLabels.length - 1 ? "end" : "middle"}">${label}</text>`).join("")}
  </svg>`;
}

function headingMarkup() {
  if (appState.view === "overview") return "";
  const [title, heading, subtitle] = viewTitles[appState.view];
  return `<div class="page-heading"><div><p class="eyebrow">${title.toUpperCase()}</p><h1>${heading}</h1><p class="page-subtitle">${subtitle}</p></div></div>`;
}

function overviewView() {
  const liveMode = appState.liveStorage.mode === "live";
  const demoMode = appState.liveStorage.mode === "demo";
  const metrics = dashboardMetrics();
  const providerName = appState.provider === "All Providers" ? "All Cloud Providers" : appState.provider;
  const list = filteredFiles().slice(0, 4);
  const reportingCount = metrics ? metrics.accounts : 0;
  const reportingLabel = `${reportingCount} ${reportingCount === 1 ? "Provider" : "Providers"} reporting quota`;
  const dataLabel = liveMode ? metrics ? "LIVE DATA" : "NO LIVE DATA" : appState.liveStorage.mode === "demo" ? "SAMPLE DATA" : "CHECKING";
  const primaryAction = liveMode
    ? `<button class="button button-primary" type="button" data-action="refresh">${icon("refresh")}Refresh live storage</button>`
    : demoMode
      ? `<button class="button button-primary" type="button" data-view="simulator">${icon("sparkles")}Review ${metrics.savings} Savings</button>`
      : `<button class="button button-primary" type="button" disabled>${icon("refresh")}Checking storage...</button>`;
  const storageVisuals = liveMode
    ? `<div class="live-data-placeholder"><strong>Live category and history charts are not available yet.</strong><p>Connected providers report current quota totals. This app does not yet collect historical snapshots or scan file metadata.</p></div>`
    : `<div class="storage-visuals"><div class="chart-wrap"><div class="chart-legend"><span class="legend-key"><i></i>Used storage</span><span class="legend-key forecast"><i></i>Forecast</span></div>${chartSvg()}</div>
          <div class="usage-breakdown"><div class="donut" role="img" aria-label="Sample storage categories: videos 42 percent, photos 27 percent, documents 17 percent, other 14 percent"><div class="donut-hole"><strong>84%</strong><small>sample</small></div></div><div class="category-list"><div class="category-row"><i></i><span>Videos</span><strong>42%</strong></div><div class="category-row"><i></i><span>Photos</span><strong>27%</strong></div><div class="category-row"><i></i><span>Documents</span><strong>17%</strong></div><div class="category-row"><i></i><span>Other</span><strong>14%</strong></div></div></div>
        </div>`;
  const recommendations = liveMode
    ? `<div class="live-data-placeholder"><strong>File-based recommendations are turned off.</strong><p>Only quota data is requested. The sample file list and cleanup suggestions are not based on your connected accounts.</p><button class="view-all" type="button" data-action="connect">Manage connections</button></div>`
    : `<article class="recommendation-card"><span class="recommendation-icon">${icon("video")}</span><div class="recommendation-copy"><strong>Review old video exports</strong><p>3 large videos haven't been opened in over a year.</p><button type="button" data-view="files">Review files →</button></div></article>
        <article class="recommendation-card amber"><span class="recommendation-icon">${icon("copy")}</span><div class="recommendation-copy"><strong>Possible duplicate copies</strong><p>We found 4 groups that may contain duplicates.</p><button type="button" data-view="duplicates">Review matches →</button></div></article>
        <article class="recommendation-card blue"><span class="recommendation-icon">${icon("folder")}</span><div class="recommendation-copy"><strong>Make a little room</strong><p>Moving archived files could free up useful space.</p><button type="button" data-view="simulator">Try the simulator →</button></div></article>`;
  return `
    <section class="welcome-card">
      <div class="welcome-badge">${icon("sparkles")}${liveMode ? metrics ? "LIVE QUOTA" : "LIVE MODE" : demoMode ? "SAMPLE PREVIEW" : "STORAGE STATUS"} <span>•</span> ${providerName}</div>
      <div class="welcome-copy">
        <h1>Good Morning, Welcome to <span>CloudGuard AI</span></h1>
        <p>${liveMode ? providerStatusMessage() : demoMode ? "This preview uses simulated storage telemetry. No cloud account is contacted, and no files are accessed or modified." : providerStatusMessage()}</p>
        <div class="welcome-actions">
          ${primaryAction}
          <button class="button button-secondary" type="button" data-view="assistant">${icon("sparkles")}Ask CloudGuard AI</button>
          <button class="button button-secondary" type="button" data-action="connect">Manage connections</button>
        </div>
      </div>
      <div class="sync-status"><i></i>${liveMode ? `Checked ${formatSyncTime(appState.lastSync)}` : demoMode ? "Sample data" : appState.liveStorage.mode === "loading" ? "Checking providers" : "Live data unavailable"} <button type="button" data-action="refresh">Refresh</button></div>
    </section>
    <div class="stats-grid">
      <article class="stat-card total-storage-card"><div class="stat-top"><span>TOTAL CLOUD STORAGE</span><span class="stat-icon">${icon("cloud")}</span></div><div class="stat-value">${metrics ? metrics.total : "—"} ${metrics && metrics.totalDetail ? `<small>(${metrics.totalDetail})</small>` : ""}</div><div class="stat-foot"><span>${liveMode ? reportingLabel : metrics ? `${metrics.accounts} Sample Accounts` : "Waiting for provider data"}</span><span class="demo-label">${dataLabel}</span></div></article>
      <article class="stat-card used-storage-card"><div class="stat-top"><span>STORAGE USED</span><span class="stat-icon">${icon("harddrive")}</span></div><div class="stat-value">${metrics ? metrics.used : "—"}${metrics && metrics.usedPercent !== null ? `<strong>${metrics.usedPercent}%</strong>` : ""}</div><div class="storage-progress" role="img" aria-label="${metrics && metrics.usedPercent !== null ? `${metrics.usedPercent}% of storage used` : "Storage usage unavailable"}"><i style="width:${metrics && metrics.usedPercent !== null ? metrics.usedPercent : 0}%"></i></div></article>
      <article class="stat-card available-storage-card"><div class="stat-top"><span>AVAILABLE STORAGE</span><span class="stat-icon">${icon("lock")}</span></div><div class="stat-value">${metrics ? metrics.available : "—"}${metrics && metrics.freePercent !== null ? `<small>(${metrics.freePercent}% free)</small>` : ""}</div><div class="stat-foot">${liveMode ? "Quota reported by connected providers" : metrics ? `Est. full in <strong>${metrics.fullDate}</strong>` : "No live quota available"}</div></article>
      <article class="stat-card savings-card"><div class="stat-top"><span>POTENTIAL SPACE SAVINGS</span><span class="stat-icon">${icon("sparkles")}</span></div><div class="stat-value">${liveMode ? "—" : metrics ? metrics.savings : "—"}</div>${liveMode ? `<span class="savings-link">Requires file metadata analysis; not estimated</span>` : `<button class="savings-link" type="button" data-view="simulator">Inspect sample cleanup candidates ${icon("arrow")}</button>`}</article>
    </div>
    <div class="dashboard-grid">
      <section class="panel storage-panel">
        <div class="panel-heading"><div><h2>Storage Breakdown</h2><p>${liveMode ? "Current quotas only; no live file-category breakdown" : `Sample usage mix and history for ${providerName}`}</p></div>${liveMode ? "" : `<select class="period-select" aria-label="Chart period" data-action="chart-period"><option>6 months</option><option>12 months</option></select>`}</div>
        ${storageVisuals}
      </section>
      <section class="panel recommendation-panel">
        <div class="panel-heading"><div><h2>Smart recommendations</h2><p>${liveMode ? "Live file analysis is not enabled" : "Sample suggestions only"}</p></div>${liveMode ? "" : `<button class="view-all" type="button" data-view="assistant">View all →</button>`}</div>
        ${recommendations}
      </section>
    </div>
    <section class="panel files-panel">
      <div class="files-panel-head"><div><h2>Largest files</h2><p>${liveMode ? "Sample file list - not read from connected accounts" : "Sample files for preview only"}</p></div><button class="view-all" type="button" data-view="files">See sample files →</button></div>
      ${fileTable(list)}
      <div class="table-footer"><span>Showing ${list.length} of ${filteredFiles().length} sample files</span><span>Files are never read or changed by quota sync.</span></div>
    </section>
    <div class="recommendation-strip"><span class="strip-icon">${icon("sparkles")}</span><p><strong>${liveMode ? "Live data scope:" : "Preview mode:"}</strong> ${liveMode ? "Only provider quota totals are live. Files, duplicates, history, and recommendations remain sample data; Google Drive and Photos share quota, and iCloud quota is unsupported." : "Usage, files, and recommendations are illustrative sample data. No cloud accounts are connected."}</p><button class="button button-secondary" type="button" data-action="connect">${liveMode ? "Manage connections" : "Explore account setup"} ${icon("arrow")}</button></div>`;
}

function filesView() {
  const matching = filteredFiles();
  const providers = ["All Providers", "Google Drive", "Google Photos", "OneDrive", "iCloud"];
  return `<section class="panel content-panel"><div class="panel-heading"><div><h2>Largest files</h2><p>Sorted by size · ${matching.length} sample ${matching.length === 1 ? "file" : "files"}</p></div><select class="filter-select" aria-label="Filter by cloud account">${providers.map((provider) => `<option value="${provider}" ${appState.provider === provider ? "selected" : ""}>${provider}</option>`).join("")}</select></div>
    <div class="content-toolbar"><p>Review files here; CloudGuard never moves or deletes anything for you.</p><span class="source-pill"><i></i>Sample data</span></div>${fileTable(matching, { actions: true })}</section>
    <div class="recommendation-strip"><span class="strip-icon">${icon("sparkles")}</span><p><strong>Tip:</strong> Start with files you recognize and no longer need. Age or size alone doesn't mean a file is safe to remove.</p></div>`;
}

function duplicatesView() {
  const visible = duplicateGroups.filter((group) => !appState.dismissedDuplicates.has(group.id) && (appState.provider === "All Providers" || group.providers.includes(appState.provider)));
  const groups = visible.map((group) => `<article class="duplicate-group"><span class="group-icon">${icon("copy")}</span><div class="duplicate-info"><strong>${group.name}</strong><small>${group.info}</small></div><div class="duplicate-saving"><strong>${group.size}</strong><small>${group.count} possible copies</small></div><div class="group-actions"><button class="button button-secondary" type="button" data-action="duplicate-details" data-group="${group.id}">Compare</button><button class="icon-button" type="button" data-action="dismiss-duplicate" data-group="${group.id}" aria-label="Dismiss ${group.name}">×</button></div></article>`).join("");
  const emptyMessage = appState.provider === "All Providers" ? "All sample groups have been dismissed. Nice and tidy." : `No sample duplicate groups are available for ${appState.provider}.`;
  return `<section class="panel content-panel"><div class="panel-heading"><div><h2>Possible duplicate groups</h2><p>Potential matches based on sample names and metadata</p></div><span class="source-pill"><i></i>${visible.length} groups</span></div><div class="muted-note">These are suggestions, not confirmed duplicates. Similar names or photos can still be different files. Compare each item in your cloud provider before taking action.</div>${groups || `<div class="empty-state">${emptyMessage}</div>`}</section>
    <div class="recommendation-strip"><span class="strip-icon">${icon("lock")}</span><p><strong>You're in charge.</strong> CloudGuard only identifies candidates. Nothing is removed or changed automatically.</p></div>`;
}

function forecastView() {
  return `<div class="forecast-grid"><section class="panel forecast-chart-panel"><div class="panel-heading"><div><h2>Usage trend &amp; estimate</h2><p>Illustrative usage in GB · past trend extended forward</p></div><span class="source-pill"><i></i>Sample data</span></div><div class="chart-legend"><span class="legend-key"><i></i>Observed usage</span><span class="legend-key forecast"><i></i>Projected usage</span></div>${chartSvg(true)}<p class="assumption-note">This preview uses a simplified trend line. A real forecast needs multiple syncs over time and may be affected by uploads, cleanup, plan changes, and provider reporting delays.</p></section>
      <div class="forecast-summary"><article class="forecast-tile"><span>Estimated available</span><strong>~6 months</strong><small>At the recent illustrative growth rate.</small></article><article class="forecast-tile"><span>Average monthly growth</span><strong>+26.2 GB</strong><small>Based on the sample history shown.</small></article><article class="forecast-tile"><span>Current headroom</span><strong>157.4 GB</strong><small>About 16% of total sample capacity.</small></article></div></div>
    <div class="recommendation-strip"><span class="strip-icon">${icon("clock")}</span><p><strong>Forecasts are estimates.</strong> CloudGuard will need real historical storage snapshots to make a useful personal prediction.</p></div>`;
}

function simulatorView() {
  const selected = files.filter((file) => appState.selectedFiles.has(file.id));
  const savedMb = selected.reduce((total, file) => total + (file.size < 10 ? file.size * 1024 : file.size), 0);
  const savedLabel = savedMb >= 1024 ? `${(savedMb / 1024).toFixed(2)} GB` : `${Math.round(savedMb)} MB`;
  return `<div class="simulator-layout"><section class="panel content-panel simulator-list"><div class="panel-heading"><div><h2>Choose files to include</h2><p>Select sample files to see a possible savings estimate</p></div><button class="view-all" type="button" data-action="clear-selection">Clear selection</button></div>
      <div class="content-toolbar"><p>${selected.length} selected</p><span class="source-pill"><i></i>Preview only</span></div>${fileTable(files, { selectable: true })}</section>
      <aside class="simulator-summary"><p class="eyebrow">YOUR SCENARIO</p><h2>Potential space saved</h2><p>This estimate assumes the selected files are removed from storage. No files will be touched.</p><div class="savings-number">${savedLabel}</div><small>${selected.length} ${selected.length === 1 ? "file" : "files"} in your scenario</small><button class="button" type="button" data-action="simulate-confirm" ${selected.length ? "" : "disabled"}>Review this scenario ${icon("arrow")}</button></aside></div>
    <div class="recommendation-strip"><span class="strip-icon">${icon("lock")}</span><p><strong>Simulation only.</strong> This tool doesn't delete, move, or modify any of your files.</p></div>`;
}

function assistantView() {
  return `<div class="assistant-layout"><section class="panel chat-panel"><div class="chat-header"><span class="assistant-avatar">${icon("sparkles")}</span><div><strong>CloudGuard guide</strong><small>Preview assistant · uses sample data</small></div></div>
      <div class="chat-messages" id="chat-messages"><div class="chat-message">Hi Sam! I can help explain the <strong>sample storage dashboard</strong>. Ask about large files, possible duplicates, or the storage estimate. This preview doesn't access live accounts.</div></div>
      <form class="chat-form" id="chat-form"><input id="chat-input" type="text" placeholder="Ask a storage question..." aria-label="Ask the storage assistant" autocomplete="off" /><button type="submit" aria-label="Send message">${icon("send")}</button></form></section>
      <aside class="panel suggestion-panel"><h3>Try asking</h3><button class="suggestion-chip" type="button" data-prompt="What are my largest files?">What are my largest files?</button><button class="suggestion-chip" type="button" data-prompt="How much space is available?">How much space is available?</button><button class="suggestion-chip" type="button" data-prompt="How does the forecast work?">How does the forecast work?</button><button class="suggestion-chip" type="button" data-prompt="What duplicates should I review?">What duplicates should I review?</button><button class="suggestion-chip" type="button" data-view="server-cost">Review sample server costs</button><p class="assistant-disclaimer">Responses are generated from this prototype's sample data, not a connected AI service.</p></aside></div>`;
}

function serverCostView() {
  const visibleServers = sampleServers.filter((server) => appState.serverProvider === "All providers" || server.provider === appState.serverProvider);
  const monthlySpend = visibleServers.reduce((total, server) => total + server.monthlyCost, 0);
  const savingsOpportunity = visibleServers.reduce((total, server) => total + server.potentialSavings, 0);
  const reviewCount = visibleServers.filter((server) => server.potentialSavings > 0).length;
  const pendingDecisions = visibleServers.filter((server) => server.potentialSavings > 0 && !appState.serverReviews[server.id]).length;
  const serverCards = visibleServers.map((server) => {
    const review = appState.serverReviews[server.id];
    const status = review === "approved"
      ? "Plan approved · demo only"
      : review === "declined"
        ? "Kept unchanged · demo only"
        : server.potentialSavings > 0
          ? "Review candidate"
          : "Active traffic";
    const statusClass = review ? "reviewed" : server.potentialSavings > 0 ? "review" : "active";
    const estimatedSavings = server.potentialSavings
      ? `$${server.potentialSavings}/mo sample estimate`
      : "No savings suggested";
    return `<article class="server-resource-card">
      <div class="server-resource-head"><div><strong>${server.name}</strong><small>${server.provider} · ${server.instanceType} · ${server.region} · ${server.environment}</small></div><span class="server-status ${statusClass}">${status}</span></div>
      <div class="server-metrics">
        <div><span>30-day avg CPU</span><strong>${server.averageCpu}</strong></div>
        <div><span>Network activity</span><strong>${server.network}</strong></div>
        <div><span>Last user request</span><strong>${server.lastRequest}</strong></div>
        <div><span>Monthly cost</span><strong>$${server.monthlyCost}</strong></div>
      </div>
      <div class="server-recommendation"><strong>${server.recommendation}</strong><p>${server.reason}</p></div>
      <div class="server-card-footer"><span>${estimatedSavings}</span><button class="button button-secondary" type="button" data-action="review-server" data-server-id="${server.id}">Review recommendation</button></div>
    </article>`;
  }).join("");

  return `<div class="server-cost-view">
    <div class="server-demo-banner"><span class="server-demo-mark">${icon("server")}</span><div><strong>REFERENCE MODE · FICTIONAL SERVER DATA</strong><p>No cloud account is connected here. These example metrics are not live, and this assistant cannot transfer, stop, or delete resources.</p></div></div>
    <section class="panel server-input-panel">
      <div class="panel-heading"><div><h2>Example inputs</h2><p>Pre-filled for a future server inventory integration.</p></div><span class="source-pill"><i></i>Last 30 days · sample</span></div>
      <form class="server-analysis-form" id="server-analysis-form">
        <label class="server-field"><span>Example cloud account</span><input type="text" value="northwind-enterprise-demo" readonly /></label>
        <label class="server-field"><span>Provider</span><select id="server-provider"><option value="All providers" ${appState.serverProvider === "All providers" ? "selected" : ""}>All providers</option><option value="AWS" ${appState.serverProvider === "AWS" ? "selected" : ""}>AWS</option><option value="Azure" ${appState.serverProvider === "Azure" ? "selected" : ""}>Azure</option><option value="GCP" ${appState.serverProvider === "GCP" ? "selected" : ""}>Google Cloud</option></select></label>
        <div class="server-field"><span>Usage window</span><strong class="server-window-value">Last 30 days (example)</strong></div>
        <button class="button button-primary" type="submit">${icon("refresh")}Analyze sample inventory</button>
      </form>
      <p class="server-analysis-status" role="status">${appState.serverScanned ? `Sample analysis complete for ${appState.serverProvider}. No cloud provider was contacted.` : "Example values are ready. Analyze to review the sample usage signals."}</p>
    </section>
    <div class="stats-grid server-summary-grid">
      <article class="stat-card"><div class="stat-top"><span>SAMPLE SERVERS</span><span class="stat-icon">${icon("server")}</span></div><div class="stat-value">${visibleServers.length}</div><div class="stat-foot">Example inventory only</div></article>
      <article class="stat-card"><div class="stat-top"><span>EXAMPLE MONTHLY SPEND</span><span class="stat-icon">${icon("database")}</span></div><div class="stat-value">$${monthlySpend.toLocaleString("en-US")}<small>/mo</small></div><div class="stat-foot">Fictional provider costs</div></article>
      <article class="stat-card"><div class="stat-top"><span>REVIEW OPPORTUNITY</span><span class="stat-icon">${icon("sparkles")}</span></div><div class="stat-value">$${savingsOpportunity.toLocaleString("en-US")}<small>/mo*</small></div><div class="stat-foot">${reviewCount} sample recommendation${reviewCount === 1 ? "" : "s"} · not guaranteed</div></article>
      <article class="stat-card"><div class="stat-top"><span>DECISIONS REQUIRED</span><span class="stat-icon">${icon("lock")}</span></div><div class="stat-value">${pendingDecisions}</div><div class="stat-foot">Human review before any change</div></article>
    </div>
    <p class="server-estimate-note">* Sample estimates only; transfer, storage-target, contract, and migration costs are not included.</p>
    <section class="panel server-inventory-panel">
      <div class="panel-heading"><div><h2>Usage signals and recommendations</h2><p>Low CPU alone does not prove a server is unused. Check requests, jobs, queues, storage, schedules, and owners.</p></div><span class="source-pill"><i></i>${visibleServers.length} sample resources</span></div>
      <div class="server-resource-list">${serverCards || `<p class="empty-state">No sample servers match this provider.</p>`}</div>
    </section>
    <div class="server-lower-grid">
      <section class="panel server-migration-panel">
        <div class="panel-heading"><div><h2>Example migration before retirement</h2><p>Sample plan · legacy-fileshare-01 · 1.8 TB</p></div><span class="source-pill"><i></i>Not started</span></div>
        <div class="server-migration-route"><span><small>Source</small><strong>GCP · legacy-fileshare-01</strong></span><span class="migration-arrow" aria-hidden="true">→</span><span><small>Example target</small><strong>Azure Files · review first</strong></span></div>
        <ol class="server-checklist"><li>Confirm owner, dependencies, data class, region, and transfer cost.</li><li>Snapshot the source and copy approved files with permissions.</li><li>Compare checksums; test application access and restore from backup.</li><li>Only after a monitored verification window, review retiring the old server.</li></ol>
        <button class="button button-secondary" type="button" data-action="review-server" data-server-id="gcp-legacy-fileshare">Review sample migration plan</button>
      </section>
      <aside class="panel server-safety-panel"><span class="server-safety-icon">${icon("lock")}</span><h2>Nothing changes without review</h2><ul><li>Confirm the service owner and business impact.</li><li>Check peak usage, scheduled jobs, autoscaling, and dependencies.</li><li>Back up and verify data before migration or retirement.</li><li>Get explicit approval before any real stop, transfer, or deletion.</li></ul><p>This prototype has no server APIs. Review buttons only record a local demo decision.</p></aside>
    </div>
  </div>`;
}

function reviewServer(serverId) {
  const server = sampleServers.find((item) => item.id === serverId);
  if (!server) {
    console.error("Could not find the requested sample server.", serverId);
    showToast("That sample server could not be found.");
    return;
  }
  const isMigration = server.id === "gcp-legacy-fileshare";
  const extra = `<div class="server-review-details">
    <p><strong>Suggested next step:</strong> ${server.recommendation}</p>
    <p>${server.reason}</p>
    ${isMigration ? "<p><strong>Migration safeguards:</strong> snapshot first, copy approved files and permissions, verify checksums, test restore and application access, then keep the source available through a monitored rollback window.</p>" : "<p><strong>Before changing anything:</strong> confirm the owner, dependencies, scheduled work, alerts, backups, and a rollback plan.</p>"}
    <div class="server-review-actions"><button class="button button-primary" type="button" data-action="approve-server-plan" data-server-id="${server.id}">Record approval · demo only</button><button class="button button-secondary" type="button" data-action="decline-server-plan" data-server-id="${server.id}">Keep server unchanged</button></div>
    <div class="modal-notice">This records a sample decision in this page only. It will not transfer files, stop a server, or delete anything.</div>
  </div>`;
  showModal(`Review ${server.name}`, `Example only · $${server.monthlyCost}/month estimated sample cost · ${server.provider}. No live usage was checked.`, extra);
}

async function refreshLiveStorage(notify = false) {
  if (window.location.protocol === "file:") {
    if (notify) showToast("This is the sample preview. Run the server to refresh connected accounts.");
    return false;
  }
  try {
    const response = await fetch("/api/storage", {
      headers: { Accept: "application/json" },
      cache: "no-store"
    });
    if (!response.ok) throw new Error(`Storage API returned ${response.status}`);
    const result = await response.json();
    if (!result || result.mode !== "live" || !Array.isArray(result.providers)) {
      throw new Error("Storage API response was incomplete");
    }
    appState.liveStorage = result;
    appState.liveError = "";
    appState.lastSync = new Date(result.refreshedAt || Date.now());
    render();
    if (notify) {
      const failures = result.providers.filter((provider) => provider.status === "error");
      showToast(failures.length ? "Storage status refreshed; one or more providers need attention." : "Live storage status refreshed.");
    }
    return true;
  } catch (error) {
    console.error("Live storage refresh failed:", error);
    appState.liveStorage = { mode: "unavailable", providers: [] };
    appState.liveError = "Live storage could not be loaded. Check the server and try again.";
    render();
    if (notify) showToast(appState.liveError);
    return false;
  }
}

function updateDataSourceStatus() {
  const label = document.getElementById("data-source-status");
  const dot = document.getElementById("data-source-dot");
  if (!label || !dot) return;
  if (appState.view === "server-cost") {
    label.textContent = "Server assistant · Sample data only";
    dot.className = "demo-dot";
    return;
  }
  const mode = appState.liveStorage.mode;
  if (mode === "demo") {
    label.textContent = "Preview mode · Sample data only";
    dot.className = "demo-dot";
    return;
  }
  if (mode === "loading") {
    label.textContent = "Checking connected accounts...";
    dot.className = "demo-dot";
    return;
  }
  if (mode === "unavailable") {
    label.textContent = "Live storage unavailable · no current values";
    dot.className = "demo-dot status-error";
    return;
  }
  const count = ["googleDrive", "oneDrive"].filter((id) => providerRecord(id)?.status === "connected").length;
  label.textContent = count
    ? `Live quota · checked ${formatDate(appState.lastSync)}`
    : "Live mode · No accounts connected";
  dot.className = count ? "demo-dot status-live" : "demo-dot";
}

function render() {
  const [title] = viewTitles[appState.view];
  document.getElementById("breadcrumb-current").textContent = title;
  updateDataSourceStatus();
  const serverView = appState.view === "server-cost";
  document.querySelector(".search-box").hidden = serverView;
  document.querySelector(".mobile-search").hidden = serverView;
  document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.view === appState.view));
  document.querySelectorAll(".provider-tab[data-provider]").forEach((button) => {
    const active = !serverView && button.dataset.provider === appState.provider;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const serverAssistantTab = document.querySelector(".server-assistant-tab");
  serverAssistantTab.classList.toggle("active", serverView);
  if (serverView) serverAssistantTab.setAttribute("aria-current", "page");
  else serverAssistantTab.removeAttribute("aria-current");
  const filesCount = document.querySelector('.nav-link[data-view="files"] .nav-count');
  if (filesCount) filesCount.textContent = String(filteredFiles().length);
  const duplicateCount = document.querySelector('.nav-link[data-view="duplicates"] .nav-count');
  if (duplicateCount) {
    duplicateCount.textContent = String(duplicateGroups.filter((group) => !appState.dismissedDuplicates.has(group.id) && (appState.provider === "All Providers" || group.providers.includes(appState.provider))).length);
  }
  document.querySelector(".floating-assistant").hidden = appState.view === "assistant";
  const body = {
    overview: overviewView,
    files: filesView,
    duplicates: duplicatesView,
    forecast: forecastView,
    simulator: simulatorView,
    assistant: assistantView,
    "server-cost": serverCostView
  }[appState.view]();
  document.getElementById("view-container").innerHTML = `${headingMarkup()}${body}`;
  const selectAll = document.getElementById("select-all-files");
  if (selectAll) {
    selectAll.checked = files.every((file) => appState.selectedFiles.has(file.id));
    selectAll.indeterminate = appState.selectedFiles.size > 0 && !selectAll.checked;
  }
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

function showModal(title, copy, extra = "") {
  const modal = document.getElementById("app-modal");
  document.getElementById("modal-content").innerHTML = `<div class="modal-content"><div class="modal-top"><h2 id="modal-title">${title}</h2><button class="icon-button" type="button" data-action="close-modal" aria-label="Close dialog">${icon("close")}</button></div><p class="modal-copy">${copy}</p>${extra}<div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">Got it</button></div></div>`;
  modal.showModal();
}

function connectModal() {
  const google = providerRecord("googleDrive");
  const photos = providerRecord("googlePhotos");
  const oneDrive = providerRecord("oneDrive");
  const googleStatus = appState.liveStorage.mode === "demo"
    ? "Run the local server and configure Google OAuth in .env."
    : google?.status === "error"
      ? "Needs attention; reconnect Google to refresh quota."
      : google?.connected
      ? "Connected; reports shared Google Account quota."
      : google?.configured
        ? "Ready to connect using Google's official sign-in."
        : "Add Google OAuth app credentials to .env.";
  const microsoftStatus = appState.liveStorage.mode === "demo"
    ? "Run the local server and configure Microsoft OAuth in .env."
    : oneDrive?.status === "error"
      ? "Needs attention; reconnect Microsoft to refresh quota."
      : oneDrive?.connected
      ? "Connected; reports OneDrive quota."
      : oneDrive?.configured
        ? "Ready to connect using Microsoft's official sign-in."
        : "Add Microsoft app credentials to .env.";
  const googleAction = google?.connected && google.status !== "error"
    ? `<button class="button button-secondary" type="button" data-action="disconnect-provider" data-auth-provider="google">Disconnect</button>`
    : google?.configured
      ? `<a class="button button-secondary provider-connect" href="/auth/google/start">Connect</a>`
      : `<span class="provider-setup">Setup required</span>`;
  const microsoftAction = oneDrive?.connected && oneDrive.status !== "error"
    ? `<button class="button button-secondary" type="button" data-action="disconnect-provider" data-auth-provider="microsoft">Disconnect</button>`
    : oneDrive?.configured
      ? `<a class="button button-secondary provider-connect" href="/auth/microsoft/start">Connect</a>`
      : `<span class="provider-setup">Setup required</span>`;
  const photosAction = google?.connected && google.status === "connected"
    ? `<span class="provider-setup">Shared quota</span>`
    : google?.configured
      ? `<a class="button button-secondary provider-connect" href="/auth/google/start">Connect Google</a>`
      : `<span class="provider-setup">Unavailable</span>`;
  const extra = `
    <div class="provider-option"><span class="provider-logo">G</span><span class="provider-option-copy"><strong>Google Drive</strong><small>${googleStatus}</small></span>${googleAction}</div>
    <div class="provider-option"><span class="provider-logo">G</span><span class="provider-option-copy"><strong>Google Photos</strong><small>${photos?.message || "Uses shared Google quota; separate full-library Photos storage is not exposed."}</small></span>${photosAction}</div>
    <div class="provider-option"><span class="provider-logo">M</span><span class="provider-option-copy"><strong>Microsoft OneDrive</strong><small>${microsoftStatus}</small></span>${microsoftAction}</div>
    <div class="provider-option"><span class="provider-logo">i</span><span class="provider-option-copy"><strong>Apple iCloud</strong><small>${providerRecord("icloud")?.message || "Overall iCloud Drive quota is not available through Apple's public API."}</small></span><span class="provider-setup">Unsupported</span></div>
    <div class="modal-notice">Only current storage quota is requested. This app does not read or modify files. OAuth tokens remain server-side in the local development session; never paste credentials into the browser or commit .env.</div>`;
  showModal("Connect cloud accounts", "Connect supported providers using their official OAuth sign-in pages.", extra);
}

function openNavigationModal() {
  const navIcons = { overview: "grid", files: "file", duplicates: "copy", forecast: "chart", simulator: "sliders", assistant: "sparkles", "server-cost": "server" };
  const links = Object.entries(viewTitles).map(([view, [title]]) => `<button class="modal-nav-link ${appState.view === view ? "active" : ""}" type="button" data-view="${view}"><span class="nav-icon">${icon(navIcons[view])}</span>${title}</button>`).join("");
  showModal("Navigate CloudGuard", "Choose a workspace view.", `<nav class="modal-nav-list" aria-label="Workspace views">${links}</nav>`);
}

function respondToQuestion(question) {
  const text = question.toLowerCase();
  const providerFiles = appState.provider === "All Providers" ? files : files.filter((file) => file.source === appState.provider);
  const metrics = providerMetrics[appState.provider];
  if (text.includes("largest") || text.includes("biggest") || text.includes("large")) {
    const largest = providerFiles[0];
    const providerName = appState.provider === "All Providers" ? "all providers" : appState.provider;
    return largest
      ? `The largest sample file across ${providerName} is <strong>${largest.name}</strong> at ${largest.displaySize}. You can review the full list in <strong>Large files</strong>.`
      : "There are no sample files for this provider yet.";
  }
  if (text.includes("available") || text.includes("free") || text.includes("space")) {
    return `The sample dashboard shows <strong>${metrics.available} available</strong> out of ${metrics.total}. These figures are illustrative and aren't from a connected account.`;
  }
  if (text.includes("forecast") || text.includes("full") || text.includes("when")) {
    return `The preview estimates storage may be full around <strong>${metrics.fullDate}</strong> by extending a simplified sample growth trend. A reliable estimate would need regular, real storage snapshots.`;
  }
  if (text.includes("duplicate") || text.includes("copy") || text.includes("same")) {
    const groups = duplicateGroups.filter((group) => !appState.dismissedDuplicates.has(group.id) && (appState.provider === "All Providers" || group.providers.includes(appState.provider)));
    return `There are <strong>${groups.length} possible duplicate groups</strong> in the sample. They're only candidates; compare files in the cloud provider before deciding what to keep.`;
  }
  if (text.includes("server") || text.includes("instance") || text.includes("idle") || text.includes("vm")) {
    return "Open <strong>Server cost assistant</strong> to review fictional AWS, Azure, and Google Cloud usage examples. This preview does not inspect live servers or perform any action.";
  }
  if (text.includes("delete") || text.includes("remove")) {
    return "CloudGuard never deletes files automatically. This preview doesn't access or change files; in a real app, you'd review and confirm any action yourself.";
  }
  return "I can help with the sample dashboard. Try asking about your largest files, available space, duplicate candidates, or how the forecast works.";
}

function addChatMessage(text, isUser) {
  const messages = document.getElementById("chat-messages");
  if (!messages) return;
  const message = document.createElement("div");
  message.className = `chat-message${isUser ? " user" : ""}`;
  if (isUser) message.textContent = text;
  else message.innerHTML = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

document.querySelectorAll("[data-icon]").forEach((element) => {
  const name = element.dataset.icon;
  element.innerHTML = icon(name);
});

document.addEventListener("click", (event) => {
  const providerButton = event.target.closest("[data-provider]");
  if (providerButton) {
    appState.provider = providerButton.dataset.provider;
    if (appState.view === "server-cost") appState.view = "overview";
    render();
    return;
  }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    appState.view = viewButton.dataset.view;
    const modal = document.getElementById("app-modal");
    if (modal.open) modal.close();
    render();
    return;
  }
  const promptButton = event.target.closest("[data-prompt]");
  if (promptButton) {
    const input = document.getElementById("chat-input");
    input.value = promptButton.dataset.prompt;
    document.getElementById("chat-form").requestSubmit();
    return;
  }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action } = button.dataset;
  if (action === "home") {
    appState.view = "overview";
    render();
  } else if (action === "refresh") {
    if (appState.liveStorage.mode === "demo") {
      appState.lastSync = new Date();
      render();
      showToast(`Sample dashboard refreshed at ${formatDate(appState.lastSync)}. No cloud account was contacted.`);
    } else {
      void refreshLiveStorage(true);
    }
  } else if (action === "connect") {
    connectModal();
  } else if (action === "disconnect-provider") {
    const provider = button.dataset.authProvider;
    if (provider === "google" || provider === "microsoft") {
      void (async () => {
        try {
          const response = await fetch(`/api/providers/${provider}/disconnect`, { method: "POST" });
          if (!response.ok) throw new Error(`Disconnect returned ${response.status}`);
          await refreshLiveStorage();
          connectModal();
          showToast("Provider disconnected from this browser session.");
        } catch (error) {
          console.error("Provider disconnect failed:", error);
          showToast("Could not disconnect this provider. Please try again.");
        }
      })();
    }
  } else if (action === "menu") {
    openNavigationModal();
  } else if (action === "close-modal") {
    document.getElementById("app-modal").close();
  } else if (action === "privacy") {
    showModal("Privacy-first by design", "This standalone preview stores no account credentials and reads no cloud files. All file names, storage totals, and recommendations shown here are sample data.");
  } else if (action === "notifications") {
    showToast("You're all caught up. Notifications are not connected in this preview.");
  } else if (action === "account") {
    showToast("Account settings aren't available in this preview.");
  } else if (action === "dismiss-duplicate") {
    appState.dismissedDuplicates.add(button.dataset.group);
    render();
    showToast("Removed this suggestion from the sample review list.");
  } else if (action === "review-server") {
    reviewServer(button.dataset.serverId);
  } else if (action === "approve-server-plan" || action === "decline-server-plan") {
    const server = sampleServers.find((item) => item.id === button.dataset.serverId);
    if (!server) {
      console.error("Could not find the requested sample server.", button.dataset.serverId);
      showToast("That sample server could not be found.");
      return;
    }
    appState.serverReviews[server.id] = action === "approve-server-plan" ? "approved" : "declined";
    document.getElementById("app-modal").close();
    render();
    showToast(action === "approve-server-plan"
      ? "Sample approval recorded. No cloud resource was changed."
      : "Sample recommendation dismissed. The server was not changed.");
  } else if (action === "duplicate-details") {
    const group = duplicateGroups.find((item) => item.id === button.dataset.group);
    if (group) showModal("Compare possible copies", `${group.name}: ${group.info}. These sample details aren't enough to confirm the files are identical. Check the provider's file details before making a decision.`, `<div class="modal-notice">No files were opened, changed, or deleted.</div>`);
  } else if (action === "clear-selection") {
    appState.selectedFiles.clear();
    render();
  } else if (action === "simulate-confirm") {
    const selected = files.filter((file) => appState.selectedFiles.has(file.id));
    const savedMb = selected.reduce((total, file) => total + (file.size < 10 ? file.size * 1024 : file.size), 0);
    const savedLabel = savedMb >= 1024 ? `${(savedMb / 1024).toFixed(2)} GB` : `${Math.round(savedMb)} MB`;
    const selectedList = selected.map((file) => `<li><span>${file.name}</span><strong>${file.displaySize}</strong></li>`).join("");
    showModal(
      "Review your scenario",
      `${selected.length} sample ${selected.length === 1 ? "file" : "files"} included · ${savedLabel} potential space saved.`,
      `<ul class="scenario-file-list">${selectedList}</ul><div class="modal-notice">This is an estimate only. No files will be moved, deleted, or changed.</div>`
    );
  } else if (action === "file-info") {
    const file = files.find((item) => item.id === button.dataset.file);
    if (file) showModal(file.name, `${file.displaySize} · ${file.source} · Last modified ${file.modified}. These details come from the preview's sample dataset.`);
  }
});

document.addEventListener("change", (event) => {
  const { target } = event;
  if (target.matches("[data-select-file]")) {
    if (target.checked) appState.selectedFiles.add(target.dataset.selectFile);
    else appState.selectedFiles.delete(target.dataset.selectFile);
    render();
  } else if (target.id === "select-all-files") {
    if (target.checked) files.forEach((file) => appState.selectedFiles.add(file.id));
    else appState.selectedFiles.clear();
    render();
  } else if (target.matches('[data-action="chart-period"]')) {
    appState.chartPeriod = target.value;
    render();
    showToast(`${target.value} view selected. Sample chart is illustrative.`);
  } else if (target.matches(".filter-select")) {
    appState.provider = target.value;
    render();
  } else if (target.id === "server-provider") {
    const validProviders = ["All providers", "AWS", "Azure", "GCP"];
    if (!validProviders.includes(target.value)) {
      showToast("Choose a listed cloud provider.");
      return;
    }
    appState.serverProvider = target.value;
    appState.serverScanned = false;
    render();
  }
});

document.addEventListener("input", (event) => {
  if (!["global-search", "mobile-search"].includes(event.target.id)) return;
  appState.query = event.target.value;
  const otherSearch = document.getElementById(event.target.id === "global-search" ? "mobile-search" : "global-search");
  otherSearch.value = event.target.value;
  render();
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "server-analysis-form") {
    event.preventDefault();
    appState.serverScanned = true;
    render();
    showToast("Sample inventory reviewed. No cloud provider was contacted.");
    return;
  }
  if (event.target.id !== "chat-form") return;
  event.preventDefault();
  const input = document.getElementById("chat-input");
  const question = input.value.trim();
  if (!question) return;
  addChatMessage(question, true);
  input.value = "";
  window.setTimeout(() => addChatMessage(respondToQuestion(question), false), 180);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    const searchId = window.matchMedia("(max-width: 600px)").matches ? "mobile-search" : "global-search";
    document.getElementById(searchId).focus();
  }
  if (event.key === "Escape") {
    const modal = document.getElementById("app-modal");
    if (modal.open) modal.close();
  }
});

document.getElementById("app-modal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

render();
if (window.location.protocol !== "file:") {
  void refreshLiveStorage();
  window.setInterval(() => void refreshLiveStorage(), 60000);
  const query = new URLSearchParams(window.location.search);
  const connection = query.get("connection");
  if (connection) {
    const provider = query.get("provider") === "microsoft" ? "Microsoft" : "Google";
    window.history.replaceState({}, "", window.location.pathname);
    if (connection === "connected") {
      showToast(`${provider} account connected. Loading current quota...`);
    } else if (connection === "cancelled") {
      showToast("Provider sign-in was cancelled.");
    }
  }
}
