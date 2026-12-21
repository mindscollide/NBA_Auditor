// all routing related data like rendering components and their paths sits here in this file
import {
  SecurityAdminAuditTrail,
  AddWriteOff,
  ListWriteOff,
  ViewWriteOff,
  CompleteReports,
  CreditPolicy,
  BalanceSheetFormat,
  ApprovalFlow,
  UserAudit,
  ApprovalReasons,
  BorrowerType,
  ClassificationOfAdvances,
  ManagementUnit,
  NatureOfCharge,
  NatureOfSecurity,
  ReasonOfWriteOff,
  RejectionReasons,
  AddEditUsers,
  CreateEditRole,
  SystemAdminUserAudit,
  SecurityAdminUserAudit,
  SystemAdminAuditTrail,
  PendingApprovals,
  EditWriteOffDetails,
  ListOfPendingCases,
  ListOfApprovedCases
} from "../Container";
import { 
  AuditorLinks,
  // SecurityAdminLinks,
  // SystemAdminLinks,
  // ManagerLinks,
  // DataEntryUserLinks
} from "./Links";
// const SecurityAdminRouteData = [
//   { component: AddEditUsers, path: "Admin/AddEditUsers" },
//   { component: CreateEditRole, path: "Admin/CreateEditRoles" },
//   { component: SecurityAdminAuditTrail, path: "Admin/AuditTrail" },
//   { component: SecurityAdminAuditTrail, path: "Admin/UserAudit" },
// ]
const AuditorRouteData = [
  { component: SecurityAdminAuditTrail, path: "Admin/AuditTrail" },
  { component: SecurityAdminUserAudit, path: "Admin/UserAudit" },
]
// const SystemAdminRouteData = [
//   { component: BorrowerType, path: "Admin/BorrowerType" },
//   { component: ApprovalFlow, path: "Admin/ApprovalFlow" },
//   { component: ApprovalReasons, path: "Admin/ApprovalReasons" },
//   { component: ClassificationOfAdvances, path: "Admin/ClassificationOfAdvances" },
//   { component: ManagementUnit, path: "Admin/ManagementUnit" },
//   { component: NatureOfCharge, path: "Admin/NatureOfCharge" },
//   { component: NatureOfSecurity, path: "Admin/NatureOfSecurity" },
//   { component: ReasonOfWriteOff, path: "Admin/ReasonOfWriteOff" },
//   { component: RejectionReasons, path: "Admin/RejectionReasons" },
//   { component: SystemAdminAuditTrail, path: "Admin/AuditTrail" },
//   { component: SystemAdminUserAudit, path: "Admin/UserAudit" },
//   { component: CompleteReports, path: "Admin/CompleteReports" },
//   { component: CreditPolicy, path: "Admin/CreditPolicy" },
//   { component: BalanceSheetFormat, path: "Admin/BalanceSheetFormat" },
// ]
// const ManagerRouteData = [
//   { component: PendingApprovals, path: "Manager/PendingApprovals" },
//   { component: ViewWriteOff, path: "Manager/ViewWriteOff" },
//   { component: CompleteReports, path: "Manager/CompleteReports" },
//   { component: CreditPolicy, path: "Manager/CreditPolicy" },
//   { component: BalanceSheetFormat, path: "Manager/BalanceSheetFormat" },
//   { component: ListOfApprovedCases, path: "Manager/ListOffApprovedCases" },
// ]
// const DataEntryUserRouteData = [
//   { component: ListWriteOff, path: "DataEntryUser/ListWriteOff" },
//   { component: AddWriteOff, path: "DataEntryUser/AddWriteOff" },
//   { component: ViewWriteOff, path: "DataEntryUser/ViewWriteOff" },
//   { component: EditWriteOffDetails, path: "DataEntryUser/EditWriteOffDetails" },
//   { component: ListOfPendingCases, path: "DataEntryUser/ListOffPendingForApprovals" },
//   { component: ListOfApprovedCases, path: "DataEntryUser/ListOffApprovedCases" },
//   { component: CompleteReports, path: "DataEntryUser/CompleteReports" },
//   { component: CreditPolicy, path: "DataEntryUser/CreditPolicy" },
//   { component: BalanceSheetFormat, path: "DataEntryUser/BalanceSheetFormat" },
// ]
const UserSelection = (token,role)=>{
  let Title = ''
  let UserRoleId = ''
  let SidebarData = ''
  let MainMenu = ''
  let Notification = ''
  // if(token && role===1){
  //   Title ="Admin Dashboard"
  //   UserRoleId = role
  //   SidebarData = SecurityAdminLinks
  //   MainMenu = SecurityAdminRouteData
  //   Notification = null;
  // }
  if(token && role===3){
    Title ="Non-Banking Assets & Debt Property Swap"
    UserRoleId = role
    SidebarData = AuditorLinks
    MainMenu = AuditorRouteData
    Notification = null;
  }
  // if(token && role===2){
  //   Title = "Admin Dashboard"
  //   UserRoleId =role
  //   SidebarData = SystemAdminLinks
  //   MainMenu = SystemAdminRouteData
  //   Notification = null;
  // }
  // if(token && role===3){
  //   Title = "Manager Dashboard"
  //   UserRoleId = role
  //   SidebarData = ManagerLinks
  //   MainMenu = ManagerRouteData
  //   Notification = true;
  // }
  // if(token && role===4){
  //   Title = "DataEntry Dashboard"
  //   UserRoleId = role
  //   SidebarData = DataEntryUserLinks
  //   MainMenu = DataEntryUserRouteData
  //   Notification = null;
  // }
  return{
    Title,
    UserRoleId,
    SidebarData,
    MainMenu,
    Notification
  }
}
export {
  UserSelection
}