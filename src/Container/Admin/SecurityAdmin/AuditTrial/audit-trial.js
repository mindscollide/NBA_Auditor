import React, { useState, useEffect } from "react";
import { Typography, Space, Row, Col } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { DownloadOutlined } from "@ant-design/icons";
import {
  getAuditActionList,
  userAuditActivityReport,
} from "../../../../store/actions/reports_actions";
import styles from "../SecurityAuditor.module.css";

import {
  TextField,
  SelectBox,
  Button,
  StartToEndDate,
  Loader,
} from "../../../../Components/Elements";
import {
  DateDisplayFormat,
  DateSendingFormat,
} from "../../../../Common/Functions/date-formatter";
const AuditTrial = () => {
  const { Title } = Typography;
  const state = useSelector((state) => state);
  const { reports } = state;
  const dispatch = useDispatch();
  const [actionsList, setActionList] = useState([]);
  const [actionsvalue, setActionsvalue] = useState(null);
  const [State, setState] = useState({
    DateFrom: "",
    DateTO: "",
    LDAPAccount: "",
    MisysCode: "",
    ReferenceNumber: "",
    NPLCode: "",
    ActionID: 0,
  });
  const handleChange = (e) => {
    setState({
      ...State,
      [e.target.name]: e.target.value,
    });
  };
  //   for Date
  const [clearDateSelect, setDateClearSelect] = useState("");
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
  const setDate = (e, val) => {
    console.log()
    if (e.name && e.name === "dater" && e.startDate !== null && e.endDate !== null) {
      setState({
        ...State,
        DateFrom: DateSendingFormat(e.startDate),
        DateTO: DateSendingFormat(e.endDate)
      });
    }
    else {
      setState({
        ...State,
        DateFrom: "",
        DateTO: ""
      });
    }
  }
  const resetData = () => {
    setState({
      DateFrom: "",
      DateTO: "",
      LDAPAccount: "",
      MisysCode: "",
      ReferenceNumber: "",
      NPLCode: "",
      ActionID: 0,
    });
    setActionsvalue(null);
    setDateClearSelect(new Date().getTime());
  };

  // For Get Audit Action List
  useEffect(() => {
    dispatch(getAuditActionList());
  }, []);
  // For Action List
  useEffect(() => {
    // var addedKey, data;
    if (reports.actionGrid) {
      let data = reports.actionGrid
      let actionTitle = data.map((value, index) => {
        return (value.title)
      })
      setActionList(actionTitle)
    }
    console.log(reports.actionGrid);
  }, [reports.actionGrid]);
  useEffect(() => {
    console.log(actionsList);
  }, [actionsList]);
  const handleChangeForAction = (e, value) => {
    setActionsvalue(value);
    let selected = (reports.actionGrid || []).find((item) => item.title === value);
    setState({
      ...State,
      ActionID: selected ? selected.id : 0,
    });
  };
  console.log(State);
  return (
    <>
      <Title level={3}>Audit Trial</Title>
      <Row gutter={[8, 8]}>
        <Col xl={6} lg={6} sm={24}>
          <TextField
            fullWidth
            name="ReferenceNumber"
            label="Reference Number"
            size="small"
            autoComplete="off"
            value={State.ReferenceNumber}
            change={handleChange}
          />
        </Col>
        <Col xl={6} lg={6} sm={24}>
          <TextField
            fullWidth
            name="MisysCode"
            label="Bank Customer Code"
            size="small"
            autoComplete="off"
            value={State.MisysCode}
            change={handleChange}
          />
        </Col>
        {/* <Col xl={6} lg={6} sm={24}>
          <TextField
            fullWidth
            name="NPLCode"
            label="Borrower NPL Code"
            size="small"
            value={State.NPLCode}
            change={handleChange}
          />
        </Col> */}
        <Col xl={6} lg={6} sm={24}>
          <TextField
            fullWidth
            name="LDAPAccount"
            label="Action By"
            size="small"
            autoComplete="off"
            value={State.LDAPAccount}
            change={handleChange}
          />
        </Col>
        <div className={styles["SelectAction"]}/>
        <Col xl={6} lg={6} sm={24}>
          <SelectBox
            label="Select Action"
            size="small"
            height="10px!important"
            option={actionsList}
            value={actionsvalue}
            change={handleChangeForAction}
          />
        </Col>
        <Col xl={6} lg={6} sm={24}>
          <label><b className={styles["ActionOnFont"]}>Action On</b></label>
          <StartToEndDate
            width="400px"
            size="large"
            change={setDate}
            startvalue={State.DateFrom !== null && State.DateFrom !== "" ? DateDisplayFormat(State.DateFrom) : null}
            endvalue={State.DateTO !== null && State.DateFrom !== "" ? DateDisplayFormat(State.DateTO) : null}
            DateRange={true}
            key={clearDateSelect}
          />
        </Col>
        <Col xl={18} lg={18} sm={24}></Col>
        <Col xl={8} lg={8} sm={24}></Col>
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
        {/* </Col> */}
        {/* <div style={{ marginTop: "8%" }} /> */}
        <Col xl={24} lg={24} sm={24} align="right">
          <Space>
            <Button
              text="Download To Excel"
              icon={<DownloadOutlined />}
              applyClass="btnDarkSolid1"
              size="small"
              click={() => dispatch(userAuditActivityReport(State))}
              ghost
            />
          </Space>
        </Col>
      </Row>
      {reports.isLoading ? <Loader /> : null}
    </>
  );
};

export default AuditTrial;
