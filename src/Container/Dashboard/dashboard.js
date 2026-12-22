import React, { useState, useEffect } from "react";
import { Header, Sidebar, Main } from "../../Components/Layout";
import { Notification } from "../../Components/Elements";
import { Layout } from "antd";
import { UserSelection } from "../../Routes/routingData";
import { Loader } from "../../Components/Elements";
import { useSelector, useDispatch } from "react-redux";
import { SomeThingWentWrongRemove } from "../../store/actions/ui-actions";
import { reportDownloadErrorClear } from "../../store/actions/reports_actions";
import { APP_NAME } from "../../Common/app-name";

// NBA_MAIN's app shell (header, sidebar, one white main card, footer), pinned
// to the viewport. Auditor additions: the report loader and the Excel
// download error message.
const Dashboard = () => {
  const reports = useSelector((state) => state.reports);
  const auth = useSelector((state) => state.auth);
  const ui = useSelector((state) => state.ui);
  const dispatch = useDispatch();
  const { Content } = Layout;
  const [load, setLoad] = useState(false);
  const [open, setOpen] = useState({
    open: false,
    message: "",
  });
  // code to set loader on api calls
  useEffect(() => {
    setLoad(!!reports.isLoading);
  }, [reports.isLoading]);
  useEffect(() => {
    if (ui.SomeThingWentWrong === true) {
      setOpen({
        ...open,
        open: true,
        message:
          "Unable to connect to server please check your connection or contact support",
      });
      dispatch(SomeThingWentWrongRemove());
    }
  }, [ui.SomeThingWentWrong]);
  // Excel report download refused by the backend: show its message
  useEffect(() => {
    if (reports.downloadError) {
      setOpen({
        ...open,
        open: true,
        message: reports.downloadError,
      });
      dispatch(reportDownloadErrorClear());
    }
  }, [reports.downloadError]);

  useEffect(() => {
    if (auth.isLoggedIn === true) {
      setOpen({
        ...open,
        open: true,
        message: "Login Successfully",
      });
    }
  }, [auth.isLoggedIn]);
  const token = JSON.parse(localStorage.getItem("token"));
  const role = parseInt(JSON.parse(localStorage.getItem("role")));
  const [AppContent] = useState(UserSelection(token, role));
  return (
    <>
      <Layout style={Style.Shell}>
        <Header title={APP_NAME} />
        <Content>
          <Layout>
            <Sidebar Links={AppContent.SidebarData} />
            <Main
              routingData={AppContent.MainMenu}
              role={AppContent.UserRoleId}
            />
          </Layout>
        </Content>
        <Notification setOpen={setOpen} open={open.open} message={open.message} />
      </Layout>
      {load ? <Loader /> : null}
    </>
  );
};

const Style = {
  // Header, Sidebar, Main and Footer are all fixed-positioned (see their own
  // CSS), so this just pins the shell to exactly one viewport: the page never
  // scrolls, only the main card does.
  Shell: {
    height: "100vh",
    overflow: "hidden",
  },
};

export default Dashboard;
