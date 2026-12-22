// antd v6 theme (CSS-in-JS design tokens). This keeps the look NBA had on
// antd v4: the values that used to be Less modifyVars in craco.config.js /
// vite.config.mjs, plus v4's defaults where v5+ changed them (2px corners,
// text colour, link colour, flat "wireframe" components).
const theme = {
  token: {
    colorPrimary: "#04908b",
    colorInfo: "#04908b", // v4: @info-color = @primary-color
    colorLink: "#04908b", // v4: @link-color = @primary-color
    colorText: "rgba(0, 0, 0, 0.85)",
    colorBgLayout: "#f6f6f6",
    fontFamily: "'Open Sans', sans-serif",
    borderRadius: 2,
    wireframe: true,
  },
  components: {
    Table: {
      rowHoverBg: "#eaf4f4",
      cellPaddingBlock: 5,
      cellPaddingInline: 5,
      borderColor: "#dee6e6",
      headerBorderRadius: 2,
    },
    // MUI Autocomplete's option list (16px text, 36px rows)
    Select: {
      optionFontSize: 16,
      optionHeight: 36,
    },
    // v4 sidebar items ran edge to edge with square corners
    Menu: {
      itemMarginInline: 0,
      itemBorderRadius: 0,
      subMenuItemBorderRadius: 0,
      // v4 sidebar links inherited the submenu's whitesmoke (App.less);
      // v6 colours each item itself
      itemColor: "whitesmoke",
      itemHoverColor: "#fff",
      itemSelectedColor: "#fff",
    },
  },
};

export default theme;
