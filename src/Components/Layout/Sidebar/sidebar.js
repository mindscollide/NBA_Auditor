import React, { useState, useEffect } from "react";
import styles from "./sidebar.module.css";
import { Layout, Menu } from "antd";
import { Link, useRouteMatch } from "react-router-dom";
import {useSelector} from 'react-redux'

const Sidebar = ({ Links, ui }) => {

  const { SubMenu } = Menu;
  const { Sider } = Layout;
  const route = useRouteMatch();
  const store = useSelector(state=>state)
  const {ListOFWriteOff} = store.writeOffCases;
  const path = route.path;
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
      >
        {Links.length > 0
          ? Links.map((item, index) => {
              return (
                <SubMenu
                  key={`sub${index + 1}`}
                  icon={<i className={`${item.icon}`}></i>}
                  title={`${item.menuName}`}
                  className={styles.menuMainItem}
                >
                  {item
                    ? item.subMenu.map((nestedItem, nestedIndex) => {
                        return (
                          <Menu.Item key={nestedItem.key}>
                            <Link
                              to={`${path}${nestedItem.link}`}
                              className={styles.noLinkStyles}
                            >
                              {nestedItem.name}
                            </Link>
                          </Menu.Item>
                        );
                      })
                    : null}
                </SubMenu>
              );
            })
          : null}
      </Menu>
    </Sider>
  );
};

export default Sidebar;
