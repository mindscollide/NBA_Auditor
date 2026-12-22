// RequestMethod names sent to the NBA backend. Every action reads the user's
// token from localStorage itself at request time.
const authenticationRequestConfigs = {
  RequestMethod: "ServiceManager.Login",
};
const authenticationRefreshToken = {
  RequestMethod: "ServiceManager.RefreshToken",
};
const auditActionList = {
  RequestMethod: "ServiceManager.GetAuditActionList",
};
const userAuditActivityReportExcel = {
  RequestMethod: "UserAuditActivityReportExcel",
};
const adminActivityReport = {
  RequestMethod: "SecurityAdminActivityReportExcel",
};
export {
  authenticationRequestConfigs,
  authenticationRefreshToken,
  auditActionList,
  userAuditActivityReportExcel,
  adminActivityReport,
};
