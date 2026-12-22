import * as actions from "../action_types";

const initialState = {
  completeReport: [],
  creditPoliocyReport: [],
  balanceSheetReport: [],
  isLoading: null,
  isSuccess: null,
  isFail: null,
  errorMessage: null,
  isExecuted: false,
  responseMessage: "",
  actionGrid: [],
  downloadError: "",
};

const reportsReducer = (state = initialState, action) => {
  switch (action.type) {
    case actions.COMPLETE_REPORT_INIT:
      return { ...state, isLoading: true };
    case actions.COMPLETE_REPORT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isSuccess: true,
        isFail: false,
        completeReport: action.response.responseResult.allIndividualCases,
        isExecuted: action.response.responseResult.isExecuted,
        responseMessage: action.response.responseResult.responseMessage,
      };
    case actions.COMPLETE_REPORT_FAIL:
      return {
        ...state,
        isLoading: false,
        isSuccess: false,
        isFail: true,
        completeReport: action.response.responseResult,
        isExecuted: action.response.responseResult.isExecuted,
        responseMessage:
          action.response.responseResult.responseMessage != undefined
            ? action.response.responseResult.responseMessage
            : action.response.responseMessage,
      };
    case actions.AUDIT_ACTION_LIST_SUCCESS:
      console.log(action.response.responseResult.list);
      return {
        ...state,
        isLoading: false,
        isFail: false,
        actionGrid: action.response.responseResult.list,
      };
    case actions.AUDIT_ACTION_LIST_FAIL:
      return {
        ...state,
        isLoading: false,
        isFail: false,
        actionGrid: action.response.responseResult.list,
      };
    case actions.CREDIT_POLICY_REPORT_INIT:
      return {
        ...state,
        isLoading: true,
      };
    case actions.CREDIT_POLICY_REPORT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isSuccess: true,
        isFail: false,
        creditPoliocyReport: action.response.responseResult.companyWiseCases,
        isExecuted: action.response.responseResult.isExecuted,
        responseMessage: action.response.responseResult.responseMessage,
      };
    case actions.CREDIT_POLICY_REPORT_FAIL:
      return {
        ...state,
        isLoading: false,
        isSuccess: false,
        isFail: true,
        isExecuted: action.response.responseResult.isExecuted,
        responseMessage: action.response.responseResult.responseMessage,
      };


      // For download excel file  
      case actions.DOWNLOAD_EXCEL_FILE_INIT:
        return { ...state, isLoading: true };
  
        case actions.DOWNLOAD_EXCEL_FILE_SUCESS:
        return {
          ...state,
          isLoading: false,
          isSuccess: true,
          isFail: false,
          completeReport: action.response.responseResult.allIndividualCases,
          isRecordFound: action.response.responseResult.isExecuted,
          responseMessage: action.response.responseResult.responseMessage,
        };
      case actions.DOWNLOAD_EXCEL_FILE_FAIL:
        return {
          ...state,
          isLoading: false,
          isSuccess: false,
          isFail: true,
          completeReport: action.response.responseResult,
          isRecordFound: action.response.responseResult.isExecuted,
          responseMessage:
            action.response.responseResult.responseMessage !== undefined
              ? action.response.responseResult.responseMessage
              : action.response.responseMessage,
        };




    case actions.BALANCE_SHEET_REPORT_INIT:
      return { ...state, isLoading: true };
    case actions.BALANCE_SHEET_REPORT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isSuccess: true,
        isFail: false,
        balanceSheetReport: action.response.responseResult.balanceSheetRecords,
        isExecuted: action.response.responseResult.isExecuted,
        responseMessage: action.response.responseResult.responseMessage,
      };
    case actions.BALANCE_SHEET_REPORT_FAIL:
      return {
        ...state,
        isLoading: false,
        isSuccess: false,
        isFail: true,
        balanceSheetReport: action.response,
      };


      case actions.LOADER_REPORT:
      return { ...state, isLoading: false };
    case actions.REPORT_DOWNLOAD_ERROR:
      return { ...state, isLoading: false, downloadError: action.message };
    case actions.REPORT_DOWNLOAD_ERROR_CLEAR:
      return { ...state, downloadError: "" };
    default:
      return { ...state };
  }
};

export default reportsReducer;
