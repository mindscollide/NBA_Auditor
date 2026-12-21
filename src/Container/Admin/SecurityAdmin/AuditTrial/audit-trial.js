import React, { useState, useEffect } from "react";
import { Grid, Box } from "@material-ui/core";
import { Typography, Space } from "antd";
import { useSelector, useDispatch } from "react-redux";
import { getAuditActionList } from "../../../../store/actions/reports_actions";
import { DownloadOutlined } from "@ant-design/icons";
import { userAuditActivityReport } from "../../../../store/actions/reports_actions";
import styles from "../SecurityAuditor.module.css";
import Search from "@material-ui/icons/Search";

import {
  TextField,
  SelectBox,
  Button,
  StartToEndDate,
  Table,
  Modal,
  Loader,
  GridDataView,
} from "../../../../Components/Elements";
import {
  removeDashesFromDate,
  DateDisplayFormat,
  DateSendingFormat,
  removeDashesFromDate2,
} from "../../../../Common/Functions/date-formatter";
const AuditTrial = () => {
  const { Title } = Typography;
  const state = useSelector((state) => state);
  const { reports } = state;
  const dispatch = useDispatch();
  const [actions, setAction] = useState({
    add: false,
    delete: false,
    addRole: false,
    modalDelete: false,
  });
  const [actionsList, setActionList] = useState([]);
  const [actionsvalue, setActionsvalue] = useState([]);
  const [State, setState] = useState({
    DateFrom: "",
    DateTO: "",
    LDAPAccount: "",
    MisysCode: "",
    ReferenceNumber: "",
    NPLCode: "",
    ActionID: 0,
  });
  const add = () => {
    showModal();
    setAction({ ...actions, add: !actions.add });
  };
  const modalDelete = () => {
    showModal();
    setAction({ ...actions, modalDelete: !actions.modalDelete });
  };
  const deleteit = () => {
    showModal();
    setAction({ ...actions, delete: !actions.delete });
  };
  const addRole = () => {
    showModal();
    setAction({ ...actions, addRole: !actions.addRole });
  };
  const [isModalVisible, setIsModalVisible] = useState(false);
  const showModal = () => {
    setIsModalVisible(true);
  };
  const handleOk = () => {
    setIsModalVisible(false);
  };
  const handleCancel = () => {
    setIsModalVisible(false);
    setAction({
      add: false,
      delete: false,
      addRole: false,
      modalDelete: false,
    });
  };
  const columns = [
    {
      title: "Action By",
      dataIndex: "actionBy",
      key: "actionBy",
      align: "center",
      width: "15%",
      render: (text) => <b>{text}</b>,
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      render: (text) => <b>{text}</b>,
      align: "center",
      width: "25%",
    },
    {
      title: "Action On",
      dataIndex: "actionOn",
      key: "actionOn",
      width: "15%",
      render: (text) => (
        <>
          <b>{text.date}</b>
          <br />
          <span 
          // style={{ color: "#838383", fontSize: ".875em" }}
          className={styles["auditStyle"]}
          >
            {text.time}
          </span>
        </>
      ),
      align: "center",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      align: "center",
      width: "90%",
      render: (text) => <b>{text}</b>,
    },
    {
      title: "View Details",
      dataIndex: "viewDetail",
      key: "viewDetail",
      width: "20%",
      render: (text) => (
        <Space onClick={showModal}>
          <i className="icon-edit-list icon-size-one beachGreen"></i>
        </Space>
      ),
      align: "center",
    },
  ];
  const rows = [
    {
      key: "1",
      actionBy: "Yasir Ahmed",
      description:
        "Write Off case created for Pakistan Auto Industries – CG7GSW - 0137238",
      actionOn: { date: "01 Jan, 2021", time: "15:00" },
      action: "Write Off case Created",
      viewDetails: "",
    },
    {
      key: "2",
      actionBy: "Faheemuddin Sufi",
      description:
        "Complete Report Searched for Pakistan Auto Industries – CG7GSW - 0137238",
      actionOn: { date: "01 Jan, 2021", time: "15:00" },
      action: "	Complete Report Searched",
      viewDetails: "",
    },
    {
      key: "4",
      actionBy: "Yasir Ahmed",
      description:
        "Write Off case created for Pakistan Auto Industries – CG7GSW - 0137238",
      actionOn: { date: "01 Jan, 2021", time: "15:00" },
      action: "Write Off case Created",
      viewDetails: "",
    },
    {
      key: "5",
      actionBy: "Yasir Ahmed",
      description:
        "Write Off case created for Pakistan Auto Industries – CG7GSW - 0137238",
      actionOn: { date: "01 Jan, 2021", time: "15:00" },
      action: "Write Off case Created",
      viewDetails: "",
    },
    {
      key: "6",
      actionBy: "Yasir Ahmed",
      description:
        "Write Off case created for Pakistan Auto Industries – CG7GSW - 0137238",
      actionOn: { date: "01 Jan, 2021", time: "15:00" },
      action: "Write Off case Created",
      viewDetails: "",
    },
  ];
  const modalColumns = [
    {
      title: "Account #",
      dataIndex: "account",
      key: "account",
      align: "center",
    },
    {
      title: "Field Name",
      dataIndex: "fieldName",
      key: "fieldName",
      align: "center",
    },
    {
      title: "Previous Value",
      dataIndex: "previousValue",
      key: "previousValue",
      align: "center",
    },
    {
      title: "Updated Value",
      dataIndex: "updatedValue",
      key: "updatedValue",
      align: "center",
    },
  ];
  const modalRows = [
    {
      key: "1",
      account: "25257000356503",
      fieldName: "Financial Relief Allowed >> Principal",
      previousValue: "12,000,000",
      updatedValue: "13,500,000",
    },
    {
      key: "2",
      account: "25257000356503",
      fieldName: "Financial Relief Allowed >> Principal",
      previousValue: "12,000,000",
      updatedValue: "13,500,000",
    },
    {
      key: "4",
      account: "25257000356503",
      fieldName: "Financial Relief Allowed >> Principal",
      previousValue: "12,000,000",
      updatedValue: "13,500,000",
    },
    {
      key: "5",
      account: "25257000356503",
      fieldName: "Financial Relief Allowed >> Principal",
      previousValue: "12,000,000",
      updatedValue: "13,500,000",
    },
    {
      key: "6",
      account: "25257000356503",
      fieldName: "Financial Relief Allowed >> Principal",
      previousValue: "12,000,000",
      updatedValue: "13,500,000",
    },
  ];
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
    // setStatusValue();
    // setRoleValue();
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
    setActionsvalue(value)
    if (reports.actionGrid) {
      let data = reports.actionGrid
      let actionTitle = data.map((item, index) => {
        let title = item.title;
        let id = item.id
        if (title === value) {
          setState({
            ...State,
            ["StatusID"]: id,
          });

        }
      })
      // setActionList (actionTitle)
    }
    // setState({
    //   ...State,
    //   [e.target.name]: e.target.value,
    // });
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
            label="MISYS Customer Code"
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
            text="Search"
            icon={<Search />}
            applyClass="btnSecondarySolid2Search"
            size="small"
          />
        </Grid>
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
        {/* <div style={{ marginTop: "10%" }} /> */}
        <Grid item md={12} lg={12} sm={12}>
          {/* <Table
            rows={rows}
            columns={columns}
            pagination={false}
            scroll={{ x: "max-content" }}
          /> */}
        </Grid>
      </Grid>

      <Modal
        closeModal={handleCancel}
        modalState={isModalVisible}
        width={700}
        modalTitle={<b>Audit Details</b>}
      >
        <GridDataView />

        <Grid container>
          <Grid item md={12} lg={12} sm={12}>
            <Table rows={modalRows} columns={modalColumns} pagination={false} />
          </Grid>
        </Grid>
      </Modal>
      {reports.isLoading ? <Loader /> : null}
    </>
  );
};

export default AuditTrial;
