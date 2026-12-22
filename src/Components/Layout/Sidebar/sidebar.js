import React, { useState, useEffect } from "react";
import styles from "./sidebar.module.css";
import { Layout, Menu } from "antd";
import { Link } from "react-router";

const Sidebar = ({ Links, ui }) => {

  const { Sider } = Layout;
  // Sidebar renders inside Dashboard under App's "/NBAAuditor/*" route, so the
  // base path is fixed (this was useRouteMatch().path under react-router v5).
  const path = "/NBAAuditor";
  var parent, child;
  parent = localStorage.getItem("parent");
  child = localStorage.getItem("child");
  if (performance.navigation.type == performance.navigation.TYPE_RELOAD) {
    parent = localStorage.getItem("parent");
    child = localStorage.getItem("child");
  }
// this use effect is for refreshing
  useEffect(() => {
    if (ui.activeEdit) {
      window.location.reload();
      localStorage.setItem("parent","sub1");
      localStorage.setItem("child", "1");
    }
  }, [ui.activeEdit]);



  return (
    <Sider width={250} className={styles.sider}>
      <Menu
        mode="inline"
        defaultSelectedKeys={[child?child:"1"]}
        defaultOpenKeys={["sub1","sub2"]}
        onSelect={(e) => {
          localStorage.setItem("parent", e.keyPath[1]);
          localStorage.setItem("child", e.keyPath[0]);
        }}
        className={styles["sideBar-width"]}
        // style={{ height: "100%", border: "none!important" }}
        // antd v5+ menu items (was <SubMenu>/<Menu.Item> children)
        items={
          Links.length > 0
            ? Links.map((item, index) => ({
                key: `sub${index + 1}`,
                icon: <i className={`${item.icon}`}></i>,
                label: `${item.menuName}`,
                className: styles.menuMainItem,
                children: item
                  ? item.subMenu.map((nestedItem) => ({
                      key: nestedItem.key,
                      label: (
                        <Link
                          to={`${path}${nestedItem.link}`}
                          className={styles.noLinkStyles}
                        >
                          {nestedItem.name}
                        </Link>
                      ),
                    }))
                  : null,
              }))
            : []
        }
      />
    </Sider>
  );
};

export default Sidebar;
