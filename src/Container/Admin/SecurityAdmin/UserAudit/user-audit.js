import React, { useState, useEffect } from "react";
import { Grid, Box } from "@material-ui/core";
import { Typography, Space } from "antd";
import AddIcon from "@material-ui/icons/Add";
import { DownloadOutlined } from "@ant-design/icons";
import Search from "@material-ui/icons/Search";
import Edit from "@material-ui/icons/Edit";
import Restore from "@material-ui/icons/Restore";
import {
  removeDashesFromDate,
  DateDisplayFormat,
  DateSendingFormat,
  removeDashesFromDate2,
} from "../../../../Common/Functions/date-formatter";
import {
  CheckBox,
  SelectBox,
  Button,
  Table,
  Loader,
  GroupedButtons,
  Modal,
  StartToEndDate,
  TextField,
  Notification,
} from "../../../../Components/Elements";

import styles from "./user.module.css";

import { securityAdminActivityReport } from "../../../../store/actions/reports_actions"
// import { userAuditActivityReport } from "../../../../store/actions/reports_actions";
import { useDispatch, useSelector } from "react-redux";

const UserAudit = () => {
  const { Title, Text } = Typography;
  const dispatch = useDispatch();
  const state = useSelector((state) => state);
  const { reports } = state;
  const [open, setOpen] = useState({
    flag: false,
    message: "",
  });
  const [StatusValue, setStatusValue] = useState();
  const [roleValue, setRoleValue] = useState();
  const [status, setStatus] = useState([
    "Enabled",
    "Disabled",
    "Locked",
    "Closed",
  ]);
  const [role, setRole] = useState([
    "System Admin",
    "Security Admin",
    "Data Entry",
    "Manager",
    "Auditor",
  ]);
  const [State, setState] = useState({
    DateFrom: "",
    DateTO: "",
    UserLDAPAccount: "",
    SecurityAdminLDAPAccount: "",
    StatusID: 0,
    RoleID: 0,
  });
  //   for Date
  const [clearDateSelect, setDateClearSelect] = useState("");
  const setDate = (e, val) =>{
    console.log()
    if (e.name && e.name === "dater" && e.startDate!==null && e.endDate!==null) {
      setState({ ...State, 
        DateFrom: DateSendingFormat(e.startDate), 
        DateTO:DateSendingFormat(e.endDate)});
   }
   else{
    setState({ ...State, 
      DateFrom: "", 
      DateTO:""});
   }
  }
  // const setDate = (arg) => {
  //   var startDate = removeDashesFromDate(arg.startDate);
  //   var endDate = removeDashesFromDate(arg.endDate);
  //   console.log("h", startDate);
  //   console.log("h", endDate);
  //   setState({
  //     ...State,
  //     DateFrom: startDate,
  //     DateTO: endDate,
  //   });
  // };
  // reset All data
  const resetData = () => {
    setState({
      DateFrom: "",
      DateTO: "",
      UserLDAPAccount: "",
      SecurityAdminLDAPAccount: "",
      StatusID: 0,
      RoleID: 0,
    });
    setStatusValue();
    setRoleValue();
  };
  const [isModalVisible, setIsModalVisible] = useState(false);
  const showModal = () => {
    setIsModalVisible(true);
  };
  const handleCancel = () => {
    setIsModalVisible(false);
  };
  const handleChange = (e) => {
    setState({
      ...State,
      [e.target.name]: e.target.value,
    });
  };
  const handleForStatus = (e, value) => {
    if (value === "Enabled") {
      setState({
        ...State,
        ["StatusID"]: 1,
      });
      setStatusValue(value);
    } else if (value === "Disabled") {
      setState({
        ...State,
        ["StatusID"]: 2,
      });
      setStatusValue(value);
    } else if (value === "Locked") {
      setState({
        ...State,
        ["StatusID"]: 3,
      });
      setStatusValue(value);
    } else {
      setState({
        ...State,
        ["StatusID"]: 4,
      });
      setStatusValue(value);
    }
  };
  const handleForRole = (e, value) => {
    if (value === "System Admin") {
      setState({
        ...State,
        ["RoleID"]: 2,
      });
      setRoleValue(value);
    } else if (value === "Security Admin") {
      setState({
        ...State,
        ["RoleID"]: 1,
      });
      setRoleValue(value);
    } else if (value === "Data Entry") {
      setState({
        ...State,
        ["RoleID"]: 4,
      });
      setRoleValue(value);
    } else if (value === "Manager") {
      setState({
        ...State,
        ["RoleID"]: 3,
      });
      setRoleValue(value);
    } else {
      setState({
        ...State,
        ["RoleID"]: 5,
      });
      setRoleValue(value);
    }
  };
  console.log(State);
  return (
    <>
      <Title level={3}>Security Administrator Activity</Title>
      <Grid container spacing={1}>
        <Grid item lg={3} md={3} sm={12}>
          <TextField
            name="UserLDAPAccount"
            fullWidth
            label="Action on User"
            autoComplete="off"
            size="small"
            change={handleChange}
            value={State.UserLDAPAccount}
          />
        </Grid>
        <Grid item lg={3} md={3} sm={12}>
          <TextField
            name="SecurityAdminLDAPAccount"
            fullWidth
            label="Action By"
            autoComplete="off"
            size="small"
            change={handleChange}
            value={State.SecurityAdminLDAPAccount}
          />
        </Grid>
        {/* <Grid item lg={2} md={2} sm={12}>
          <SelectBox
            label="StatusID"
            change={handleForStatus}
            option={status}
            value={StatusValue}
            propertyName={"Fullname"}
          />
        </Grid> */}
        {/* <Grid item lg={2} md={2} sm={12}>
          <SelectBox
            label="RoleID"
            change={handleForRole}
            option={role}
            value={roleValue}
            propertyName={"Fullname"}
          />
        </Grid> */}

        <Grid item lg={6} md={6} sm={12}>
          <StartToEndDate
            // change={datehandler}
            label={"Date Range"}
            width="100%!important"
            size="large"
            change={setDate}
            key={clearDateSelect}

            startvalue={State.DateFrom!==null && State.DateFrom!==""? DateDisplayFormat(State.DateFrom):null}
            endvalue={State.DateTO!==null && State.DateFrom!=="" ?DateDisplayFormat(State.DateTO):null}
            DateRange={true}
          />
        </Grid>
        <Grid item lg={6} md={6} sm={12} align="right">
          <Space>
            <Button
              text="Download Report"
              icon={<DownloadOutlined />}
              applyClass="btnSecondarySolid2Search"
              size="small"
              click={() => dispatch(securityAdminActivityReport(State))}
              ghost
            />
          </Space>
        </Grid>
        <Grid item md={6} lg={6} sm={12} align="left">
          <Space>
            {/* <Button
              text="Search"
              icon={<Search />}
              applyClass="btnDarkSolid"
              size="small"
              // click={()=>dispatch(SearchApprovalFlow(State.ApprovalFlowName,State.ApprovalFlowDescription))}
            /> */}
            <Button
              text="Reset"
              icon={<Restore />}
              applyClass="btnSecondarySolidReset"
              size="small"
              click={resetData}
            />
          </Space>
        </Grid>
        {/* <Grid style={{ marginTop: "1%" }} item lg={12} md={11} sm={12}>
          <Title level={3}>User Status</Title>
        </Grid> */}
        {/* <Grid item lg={3} md={3} sm={12}>
          <Button
            text="Access Details"
            icon={<DownloadOutlined />}
            applyClass="btnDarkSolid"
            size="small"
            click={() => dispatch(downloadAccessDetailReport(State))}
            ghost
          />
        </Grid> */}
        {/* <Grid item lg={12} md={12} sm={12} align="center">
          <Space>
            <Button
              text="Download User Status"
              icon={<DownloadOutlined />}
              applyClass="btnDarkSolid"
              size="small"
              click={() => dispatch(securityAdminActivityReport(State))}
              ghost
            />
          </Space>
        </Grid> */}
        {/* <Grid item lg={3} md={3} sm={12}>
          <Button
            text="Login History"
            icon={<DownloadOutlined />}
            applyClass="btnDarkSolid"
            size="small"
            click={() => dispatch(downloadLoginHistoryReport(State))}
            ghost
          />
        </Grid> */}
        {/* <Grid item lg={3} md={3} sm={12}>
          <Button
            text="Status Wise"
            icon={<DownloadOutlined />}
            applyClass="btnDarkSolid"
            size="small"
            click={() => dispatch(downloadStatusWiseReport(State))}
            ghost
          />
        </Grid> */}
        {/* <Grid item lg={3} md={3} sm={12}>
          <Button
            text="Last Login"
            icon={<DownloadOutlined />}
            applyClass="btnDarkSolid"
            size="small"
            click={() => dispatch(lastLoginReport(State))}
            ghost
          />
        </Grid> */}
      </Grid>
      <Notification setOpen={setOpen} open={open.flag} message={open.message} />
      {reports.isLoading ? <Loader /> : null}
    </>
  );
};

export default UserAudit;
