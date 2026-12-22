import React, { useEffect } from "react";
import { Layout, Typography, Tooltip } from "antd";
import UserImage from "../../../assets/images/user.png";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "../../../store/actions/auth-actions";
import "./header.css";
import { useNavigate } from "react-router";
import Helper from "../../../Common/Functions/history_logout";
import { disableGoBack } from "../../../store/actions/ui-actions";

// NBA_MAIN's header: title on the left in teal, the Back / Logout icons in
// white cards, the user's name and avatar with a teal ring. MAIN's
// notification bell (System Admin sign-up requests) is left out: the Auditor
// has nothing to be notified about. The WOF FindApprovalCount call stays
// removed (it doesn't exist on the NBA backend).
const Header = ({ title }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ui = useSelector((state) => state.ui);
  const { Title } = Typography;
  const { Header } = Layout;
  const Details = JSON.parse(localStorage.getItem("UserDetails"));
  Helper.navigate = navigate;
  useEffect(() => {
    Helper.navigate = navigate;
  }, []);
  // Log out when the last open tab was closed and the app is opened again.
  useEffect(() => {
    // define increment counter part
    const tabsOpen = localStorage.getItem("tabsOpen");
    if (tabsOpen == null) {
      localStorage.setItem("tabsOpen", 1);
    } else {
      localStorage.setItem("tabsOpen", parseInt(tabsOpen) + parseInt(1));
    }

    // the decrement counter part is the "pagehide" listener in index.html
    if (performance.navigation.type == performance.navigation.TYPE_RELOAD) {
      window.localStorage.isMySessionActive = "false";
    } else {
      const newTabCount2 = localStorage.getItem("tabsOpen");
      let value = localStorage.getItem("isMySessionActive");
      if (value == "true") {
        if (newTabCount2 - 1 == 0) {
          dispatch(signOut(navigate));
          window.localStorage.isMySessionActive = "false";
        } else {
          window.localStorage.isMySessionActive = "false";
        }
      }
    }
  }, []);
  return (
    <Header className="header">
      <div className="inner-container">
        <div className="heading-main-container">
          <Title level={3} className="heading-main">
            {title}
          </Title>
        </div>
        {/* its go back button  */}
        {ui.isGoBack && (
          <Tooltip placement="bottom" title="Back">
            <div className="logout-icon-section">
              <div
                className="header-icon-card"
                onClick={() => {
                  window.history.back();
                  dispatch(disableGoBack());
                }}
              >
                <i className="icon-arrow-left icon-size-one "></i>
              </div>
            </div>
          </Tooltip>
        )}
        {/* its logout button */}
        <Tooltip placement="bottom" title="Logout">
          <div className="logout-icon-section">
            <div
              className="header-icon-card"
              onClick={() => dispatch(signOut(navigate))}
            >
              <i className="icon-login icon-size-one "></i>
            </div>
          </div>
        </Tooltip>
        {/* its avatar */}
        <div className="action-container">
          <div className="avatar">
            <div className="user-name">
              <p>
                {Details.firstName ? Details.firstName : null}{" "}
                {Details.lastName ? Details.lastName : null}
              </p>
            </div>
            <div className="user-figure">
              <img src={UserImage} alt="user" className={"user-icon-header"} />
            </div>
          </div>
        </div>
      </div>
    </Header>
  );
};

export default Header;
