import React, { useState } from "react";
import { Typography, Row, Col } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import {
  DateDisplayFormat,
  DateSendingFormat,
} from "../../../../Common/Functions/date-formatter";
import {
  Button,
  Loader,
  StartToEndDate,
  TextField,
  Notification,
} from "../../../../Components/Elements";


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
  // Layout follows NBA_MAIN's report pages (see audit-trail.js).
  return (
    <>
      <Title level={4}>Security Administrator Activity</Title>
      <Row gutter={[8, 8]}>
        <Col xl={6} lg={6} sm={24}>
          <TextField
            name="UserLDAPAccount"
            fullWidth
            label="Action on User"
            autoComplete="off"
            size="small"
            change={handleChange}
            value={State.UserLDAPAccount}
          />
        </Col>
        <Col xl={6} lg={6} sm={24}>
          <TextField
            name="SecurityAdminLDAPAccount"
            fullWidth
            label="Action By"
            autoComplete="off"
            size="small"
            change={handleChange}
            value={State.SecurityAdminLDAPAccount}
          />
        </Col>
        <Col xl={6} lg={6} sm={24}>
          <StartToEndDate
            label="Date Range"
            width="100%!important"
            size="large"
            change={setDate}
            key={clearDateSelect}
            startvalue={State.DateFrom !== null && State.DateFrom !== "" ? DateDisplayFormat(State.DateFrom) : null}
            endvalue={State.DateTO !== null && State.DateFrom !== "" ? DateDisplayFormat(State.DateTO) : null}
            DateRange={true}
          />
        </Col>
        <Col xl={6} lg={6} sm={24}></Col>
        <Col xl={8} lg={8} sm={24}></Col>
        <Col xl={4} lg={4} sm={24} align="right">
          <Button
            text="Download"
            icon={<DownloadOutlined />}
            applyClass="btnSecondarySolid2Search"
            size="small"
            click={() => dispatch(securityAdminActivityReport(State))}
          />
        </Col>
        <Col xl={4} lg={4} sm={24}>
          <Button
            text="Reset"
            icon={<i className="icon-reset"></i>}
            applyClass="btnSecondarySolidReset"
            size="small"
            click={resetData}
          />
        </Col>
        <Col xl={8} lg={8} sm={24}></Col>
      </Row>
      <Notification setOpen={setOpen} open={open.flag} message={open.message} />
      {reports.isLoading ? <Loader /> : null}
    </>
  );
};

export default UserAudit;
