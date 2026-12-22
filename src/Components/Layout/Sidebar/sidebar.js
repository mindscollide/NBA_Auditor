import React, { useState } from "react";
import styles from "./sidebar.module.css";
import { Layout, Menu } from "antd";
import { Link } from "react-router";

// NBA_MAIN's card-style sidebar (one menu open at a time, selected item
// #CCDDC5). MAIN's extra selection rules for its edit pages and the
// notification bell are left out: the Auditor has two report pages only.
const Sidebar = ({ Links }) => {
  const { Sider } = Layout;
  // Sidebar renders inside Dashboard under App's "/NBAAuditor/*" route, so the
  // base path is fixed (this was useRouteMatch().path under react-router v5).
  const path = "/NBAAuditor";

  // Selected key lives in React state (initialized from localStorage) so the
  // controlled Menu reflects live selection.
  const [selectedKey, setSelectedKey] = useState(
    () => localStorage.getItem("child") || "1"
  );
  const [openKeys, setOpenKeys] = useState(() => [
    localStorage.getItem("parent") || "sub1",
  ]);
  const selectKey = (parent, child) => {
    localStorage.setItem("parent", parent);
    localStorage.setItem("child", child);
    setSelectedKey(child);
    if (parent) setOpenKeys([parent]);
  };

  // Accordion behaviour: opening a parent closes whichever other parent was
  // open, so only one top-level menu is ever expanded at a time.
  const onOpenChange = (keys) => {
    const latestOpenKey = keys.find((key) => openKeys.indexOf(key) === -1);
    setOpenKeys(latestOpenKey ? [latestOpenKey] : keys);
  };

  const onSelect = ({ keyPath }) => {
    selectKey(keyPath[1], keyPath[0]);
  };

  // Keys: "sub1", "sub2", ... for parents and Links.js keys for children, so
  // the localStorage parent/child selection lines up.
  const menuItems = Links.map((item, index) => ({
    key: `sub${index + 1}`,
    icon: <i className={`${item.icon}`}></i>,
    label: `${item.menuName}`,
    className: styles.menuMainItem,
    children: item.subMenu.map((nestedItem) => ({
      key: String(nestedItem.key),
      label: (
        <Link to={`${path}${nestedItem.link}`} className={styles.noLinkStyles}>
          {nestedItem.name}
        </Link>
      ),
    })),
  }));

  return (
    <Sider width={230} className={styles.sider}>
      <Menu
        mode="inline"
        selectedKeys={[selectedKey]}
        openKeys={openKeys}
        onOpenChange={onOpenChange}
        onSelect={onSelect}
        className={styles.menuSidebarStyle}
        items={menuItems}
      />
    </Sider>
  );
};

export default Sidebar;
