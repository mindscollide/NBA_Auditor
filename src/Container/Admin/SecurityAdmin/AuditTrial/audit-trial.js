import React, { useState, useEffect } from "react";
import { Grid } from "@material-ui/core";
import { Typography, Space } from "antd";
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
      <Grid container spacing={1}>
        <Grid item lg={3} md={3} sm={12}>
          <TextField
            fullWidth
            name="ReferenceNumber"
            label="Reference Number"
            size="small"
            autoComplete="off"
            value={State.ReferenceNumber}
            change={handleChange}
          />
        </Grid>
        <Grid item lg={3} md={3} sm={12}>
          <TextField
            fullWidth
            name="MisysCode"
            label="Bank Customer Code"
            size="small"
            autoComplete="off"
            value={State.MisysCode}
            change={handleChange}
          />
        </Grid>
        {/* <Grid item lg={3} md={3} sm={12}>
          <TextField
            fullWidth
            name="NPLCode"
            label="Borrower NPL Code"
            size="small"
            value={State.NPLCode}
            change={handleChange}
          />
        </Grid> */}
        <Grid item lg={3} md={3} sm={12}>
          <TextField
            fullWidth
            name="LDAPAccount"
            label="Action By"
            size="small"
            autoComplete="off"
            value={State.LDAPAccount}
            change={handleChange}
          />
        </Grid>
        <div className={styles["SelectAction"]}/>
        <Grid item lg={3} md={3} sm={12}>
          <SelectBox
            label="Select Action"
            size="small"
            height="10px!important"
            option={actionsList}
            value={actionsvalue}
            change={handleChangeForAction}
          />
        </Grid>
        <Grid item md={3} lg={3} sm={12}>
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
        </Grid>
        <Grid item md={9} lg={9} sm={12}></Grid>
        <Grid item md={4} lg={4} sm={12}></Grid>
        <Grid item md={2} lg={2} sm={12}>
          <Button
            text="Reset"
            icon={<i className="icon-reset"></i>}
            applyClass="btnSecondarySolidReset"
            size="small"
            click={resetData}
          />
        </Grid>
        <Grid item md={4} lg={4} sm={12}></Grid>
        {/* </Grid> */}
        {/* <div style={{ marginTop: "8%" }} /> */}
        <Grid item lg={12} md={12} sm={12} align="right">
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
        </Grid>
      </Grid>
      {reports.isLoading ? <Loader /> : null}
    </>
  );
};

export default AuditTrial;
