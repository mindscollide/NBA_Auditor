// this is our base url or machine api: VITE_API_BASE_URL at build time (.env or
// the command line, e.g. VITE_API_BASE_URL=http://localhost for the local
// backend), else the NBA server
const baseURL = import.meta.env.VITE_API_BASE_URL || "http://192.168.18.243";
// this is our service URLs
const authenticationServiceURL = ":9020/ERM_Auth";
const SetupFormsUrl = ":9021/NBA_Admin";
const downloadExcelURL = ":9024/ExcelReport";

// this is our final Apis
const authenticationApi = baseURL + authenticationServiceURL;
const SetupFormApi = baseURL + SetupFormsUrl;
const downloadExcelFile = baseURL + downloadExcelURL;

export { authenticationApi, SetupFormApi, downloadExcelFile };
