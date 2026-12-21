import * as actions from "../action_types";
import { refreshToken } from "../actions/auth-actions";
import axios from "axios";

import {
  reportsApi,
  downloadExcelFile,
  SetupFormApi,
} from "../../Common/Api/apis-end-points";
import {
  auditActionList,
  completeReportConfigs,
  creditPolicyReportConfigs,
  balanceSheetReportConfigs,
  completeReportExcelConfigs,
  creditReportExcelConfigs,
  balanceReportExcelConfigs,
  userAuditActivityReportExcel,
  adminActivityReport,
} from "../../Common/Api/apis-config";
import { SomeThingWentWrong } from "./ui-actions";

// Get Audit Action List

const getAuditActionListSuccess = (response) => {
  return {
    type: actions.AUDIT_ACTION_LIST_SUCCESS,
    response: response,
  };
};
const getAuditActionListFailure = (response) => {
  return {
    type: actions.AUDIT_ACTION_LIST_FAIL,
    response: response,
  };
};


//for loaderreport
const LOADERREPORT = (response) => {
  return {
    type: actions.LOADER_REPORT,
    action: response,
  };
};
const getAuditActionList = (response) => {
  console.log("hi");
  let token = JSON.parse(localStorage.getItem("token"));
  let form = new FormData();
  form.append("RequestMethod", auditActionList.RequestMethod);
  form.append("RequestData", JSON.stringify({}));
  return (dispatch) => {
    axios({
      method: "post",
      url: SetupFormApi,
      data: form,
      headers: {
        _token: token,
      },
    })
      .then(async (response) => {
        if (response.data.responseCode === 417) {
          await dispatch(refreshToken());
          dispatch(getAuditActionList());
        } else if (response.data.responseCode === 200) {
          if (response.data.responseResult.isExecuted === true) {
            console.log(response.data.responseResult);
            dispatch(getAuditActionListSuccess(response.data));
          } else {
            dispatch(getAuditActionListFailure(response.data));
          }
          console.log(response.data);
        } else {
          dispatch(completeReportFailure(response.data));
        }
      })
      .catch((response) => {
        console.log(response);
        dispatch(SomeThingWentWrong(response));
      });
  };
};
//   COMPLETE REPORT ACTIONS
const completeReportInit = () => {
  return {
    type: actions.COMPLETE_REPORT_INIT,
  };
};
const completeReportSuccess = (response) => {
  return {
    type: actions.COMPLETE_REPORT_SUCCESS,
    response: response,
  };
};
const completeReportFailure = (response) => {
  return {
    type: actions.COMPLETE_REPORT_FAIL,
    response: response,
  };
};
const completeReport = (data) => {
  let token = JSON.parse(localStorage.getItem("token"));
  console.log(JSON.stringify(data));
  let form = new FormData();
  form.append("RequestMethod", completeReportConfigs.RequestMethod);
  form.append("RequestData", JSON.stringify(data));
  return (dispatch) => {
    dispatch(completeReportInit());
    axios({
      method: "post",
      url: reportsApi,
      data: form,
      headers: {
        // _token: completeReportConfigs._token,
        _token: token,
      },
    })
      .then(async (response) => {
        if (response.data.responseCode === 417) {
          await dispatch(refreshToken());
          dispatch(completeReport(data));
        } else if (response.data.responseCode === 200) {
          if (response.data.responseResult.isExecuted) {
            dispatch(completeReportSuccess(response.data));
          } else {
            dispatch(completeReportFailure(response.data));
          }
          console.log(response.data);
        } else {
          dispatch(completeReportFailure(response.data));
        }
      })
      .catch((response) => {
        console.log(response);
        dispatch(SomeThingWentWrong(response));
      });
  };
};
//   CREDIT POLICY REPORT ACTIONS
const creditPolicyReportInit = () => {
  return {
    type: actions.CREDIT_POLICY_REPORT_INIT,
  };
};
const creditPolicyReportSuccess = (response) => {
  return {
    type: actions.CREDIT_POLICY_REPORT_SUCCESS,
    response: response,
  };
};
const creditPolicyReportFauilure = (response) => {
  return {
    type: actions.CREDIT_POLICY_REPORT_FAIL,
    response: response,
  };
};
const creditPolicyReport = (data) => {
  let token = JSON.parse(localStorage.getItem("token"));
  console.log(JSON.stringify(data));
  let form = new FormData();
  form.append("RequestMethod", creditPolicyReportConfigs.RequestMethod);
  form.append("RequestData", JSON.stringify(data));
  return (dispatch) => {
    dispatch(creditPolicyReportInit());
    axios({
      method: "post",
      url: reportsApi,
      data: form,
      headers: {
        // _token: creditPolicyReportConfigs._token,
        _token: token,
      },
    })
      .then(async (response) => {
        if (response.data.responseCode === 417) {
          await dispatch(refreshToken());
          dispatch(creditPolicyReport(data));
        } else if (response.data.responseCode === 200) {
          if (response.data.responseResult.isExecuted === true) {
            dispatch(creditPolicyReportSuccess(response.data));
          } else {
            dispatch(creditPolicyReportFauilure(response.data));
          }
          console.log(response);
        } else {
          dispatch(completeReportFailure(response.data));
        }
      })
      .catch((response) => {
        console.log(response);
        dispatch(SomeThingWentWrong(response));
      });
  };
};
//   BALANCE SHEET REPORT ACTIONS
const balanceSheetReportInit = () => {
  return {
    type: actions.BALANCE_SHEET_REPORT_INIT,
  };
};
const balanceSheetReportSuccess = (response) => {
  return {
    type: actions.BALANCE_SHEET_REPORT_SUCCESS,
    response: response,
  };
};
const balanceSheetReportFauilure = (response) => {
  return {
    type: actions.BALANCE_SHEET_REPORT_FAIL,
    response: response,
  };
};
const balanceSheetReport = (data) => {
  let token = JSON.parse(localStorage.getItem("token"));
  console.log(JSON.stringify(data));
  let form = new FormData();
  form.append("RequestMethod", balanceSheetReportConfigs.RequestMethod);
  form.append("RequestData", JSON.stringify(data));
  return (dispatch) => {
    dispatch(balanceSheetReportInit());
    axios({
      method: "post",
      url: reportsApi,
      data: form,
      headers: {
        // _token: balanceSheetReportConfigs._token,
        _token: token,
      },
    })
      .then(async (response) => {
        if (response.data.responseCode === 417) {
          await dispatch(refreshToken());
          dispatch(balanceSheetReport(data));
        } else if (response.data.responseCode === 200) {
          if (response.data.responseResult.isExecuted === true) {
            dispatch(balanceSheetReportSuccess(response.data));
          } else {
            dispatch(balanceSheetReportFauilure(response.data));
          }
        } else {
          dispatch(completeReportFailure(response.data));
        }
      })
      .catch((response) => {
        console.log(response);
        dispatch(SomeThingWentWrong(response));
      });
  };
};
const downloadExcelFileInit = () => {
  return {
    type: actions.DOWNLOAD_EXCEL_FILE_INIT,
  };
};
const downloadExcelFileFail = (response) => {
  return {
    type: actions.DOWNLOAD_EXCEL_FILE_INIT,
    response: response,
  };
};
const balanceReportExcel = (data) => {
  let token = JSON.parse(localStorage.getItem("token"));
  console.log(JSON.stringify(data));
  let form = new FormData();
  form.append("RequestMethod", balanceReportExcelConfigs.RequestMethod);
  form.append("RequestData", JSON.stringify(data));
  return (dispatch) => {
    dispatch(downloadExcelFileInit());
    axios({
      method: "post",
      url: downloadExcelFile,
      data: form,
      headers: {
        // _token: balanceReportExcelConfigs._token,
        _token: token,
        "Content-Disposition": "attachment; filename=template.xlsx",
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
      responseType: "arraybuffer",
    })
      .then(async (response) => {
        if (response.data.responseCode === 417) {
          await dispatch(refreshToken());
          dispatch(balanceReportExcel(data));
        } else if (response.data.responseCode === 200) {
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", "balance-report.xlsx");
          document.body.appendChild(link);
          link.click();
          console.log(response);
        } else {
          dispatch(completeReportFailure(response.data));
        }
      })
      .catch((response) => {
        console.log(response);
        dispatch(SomeThingWentWrong(response));
      });
  };
};
const completeReportExcel = (data) => {
  let token = JSON.parse(localStorage.getItem("token"));
  console.log(JSON.stringify(data));
  let form = new FormData();
  form.append("RequestMethod", completeReportExcelConfigs.RequestMethod);
  form.append("RequestData", JSON.stringify(data));
  return (dispatch) => {
    dispatch(downloadExcelFileInit());
    axios({
      method: "post",
      url: downloadExcelFile,
      data: form,
      headers: {
        // _token: completeReportExcelConfigs._token,
        _token: token,
        "Content-Disposition": "attachment; filename=template.xlsx",
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
      responseType: "arraybuffer",
    })
      .then(async (response) => {
        if (response.data.responseCode === 417) {
          await dispatch(refreshToken());
          dispatch(completeReportExcel(data));
        } else if (response.data.responseCode === 200) {
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", "complete-report.xlsx");
          document.body.appendChild(link);
          link.click();
          console.log(response);
        } else {
          dispatch(completeReportFailure(response.data));
        }
      })
      .catch((response) => {
        console.log(response);
        dispatch(SomeThingWentWrong(response));
      });
  };
};
const creditReportExcel = (data) => {
  let token = JSON.parse(localStorage.getItem("token"));
  console.log(JSON.stringify(data));
  let form = new FormData();
  form.append("RequestMethod", creditReportExcelConfigs.RequestMethod);
  form.append("RequestData", JSON.stringify(data));
  return (dispatch) => {
    dispatch(downloadExcelFileInit());
    axios({
      method: "post",
      url: downloadExcelFile,
      data: form,
      headers: {
        // _token: creditReportExcelConfigs._token,
        _token: token,
        "Content-Disposition": "attachment; filename=template.xlsx",
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      },
      responseType: "arraybuffer",
    })
      .then(async (response) => {
        if (response.data.responseCode === 417) {
          await dispatch(refreshToken());
          dispatch(creditReportExcel(data));
        } else if (response.data.responseCode === 200) {
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", "credit-report.xlsx");
          document.body.appendChild(link);
          link.click();
          console.log(response);
        } else {
          dispatch(completeReportFailure(response.data));
        }
      })
      .catch((response) => {
        console.log(response);
        dispatch(SomeThingWentWrong(response));
      });
  };
};

// Excel downloads from /ExcelReport (Security Admin Activity, User Audit Activity).
// The backend answers with an .xlsx file when it works. Otherwise it sends either
// nothing (HTTP 204, e.g. an invalid or expired token) or a JSON error body.
const REPORT_DOWNLOAD_FAILED =
  "The report could not be downloaded. Please try again, or log in again.";
const reportDownloadError = (message) => {
  return {
    type: actions.REPORT_DOWNLOAD_ERROR,
    message: message,
  };
};
const reportDownloadErrorClear = () => {
  return {
    type: actions.REPORT_DOWNLOAD_ERROR_CLEAR,
  };
};
// Reads a JSON error body out of an arraybuffer response; null if it isn't JSON.
const readJsonFromArrayBuffer = (data) => {
  try {
    if (!data || data.byteLength === 0) return null;
    return JSON.parse(new TextDecoder("utf-8").decode(data));
  } catch (e) {
    return null;
  }
};
const downloadExcelReport = (requestMethod, data, fileName, isRetry = false) => {
  let token = JSON.parse(localStorage.getItem("token"));
  let form = new FormData();
  form.append("RequestMethod", requestMethod);
  form.append("RequestData", JSON.stringify(data));
  return (dispatch) => {
    dispatch(downloadExcelFileInit());
    // Refresh the token and try once more; give up after the second failure.
    const retryOrFail = async (message) => {
      if (!isRetry) {
        await dispatch(refreshToken());
        dispatch(downloadExcelReport(requestMethod, data, fileName, true));
      } else {
        dispatch(reportDownloadError(message || REPORT_DOWNLOAD_FAILED));
      }
    };
    const handleError = (response) => {
      // /ExcelReport only answers without a file when the token check fails:
      // an empty HTTP 204 (expired, tampered or missing token) or a JSON body such as
      // {"responseCode":400,"responseResult":"Token must consist of 3 ..."} (malformed token).
      // Either way: refresh the token and try once more.
      const body = readJsonFromArrayBuffer(response && response.data);
      const result = body && body.responseResult;
      const message =
        result && typeof result === "object" && result.responseMessage
          ? result.responseMessage
          : REPORT_DOWNLOAD_FAILED;
      retryOrFail(message);
    };
    axios({
      method: "post",
      url: downloadExcelFile,
      data: form,
      headers: {
        _token: token,
      },
      responseType: "arraybuffer",
    })
      .then((response) => {
        const contentType = (response.headers["content-type"] || "").toLowerCase();
        const isFile =
          response.status === 200 &&
          response.data &&
          response.data.byteLength > 0 &&
          !contentType.includes("json");
        if (isFile) {
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement("a");
          link.href = url;
          link.setAttribute("download", fileName);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
          dispatch(LOADERREPORT(false));
        } else {
          handleError(response);
        }
      })
      .catch((error) => {
        if (error && error.response) {
          // the server answered with an error status (400/500)
          handleError(error.response);
        } else {
          dispatch(LOADERREPORT(false));
          dispatch(SomeThingWentWrong(error));
        }
      });
  };
};

//For security Admin Activity Report
const securityAdminActivityReport = (data) =>
  downloadExcelReport(
    adminActivityReport.RequestMethod,
    data,
    "Security_Administrator_Activities.xlsx"
  );

// For User Audit Activity Report
const userAuditActivityReport = (data) =>
  downloadExcelReport(
    userAuditActivityReportExcel.RequestMethod,
    data,
    "User-Activity-Audit-Report.xlsx"
  );


export {
  completeReport,
  creditPolicyReport,
  balanceSheetReport,
  balanceReportExcel,
  completeReportExcel,
  creditReportExcel,
  securityAdminActivityReport,
  userAuditActivityReport,
  getAuditActionList,
  reportDownloadErrorClear,
};
