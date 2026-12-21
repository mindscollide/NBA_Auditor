import { Checkbox } from "antd";
import { Box } from "@material-ui/core";
import styles from "./checkbox.module.css";
function onChange(checkedValues) {
  console.log("checked = ", checkedValues);
}

// const Styles = {
//   parentCheckBox: {
//     color: "#025f5c",
//     fontWeight: "600",
//   },
//   childCheckbox: {
//     marginTop: 10,
//   },
// };

const CheckBoxesList = () => {
  return (
    <>
      <Checkbox.Group
        // style={{ width: "100%" ,padding:10}}
        className={styles["checkboxWidthGroup"]}
        onChange={onChange}
      >
        <Box
          // display="flex" flexDirection="column"
          className={styles["Boxcheck"]}
          fullWidth
        >
          <Checkbox value="CaptureWriteOff">
            <span
              // style={Styles.parentCheckBox}
              className={styles["parentCheckbox"]}
            >
              {" "}
              Capture Write Off
            </span>
          </Checkbox>
          <Checkbox
            value="AddWriteOff"
            // style={Styles.childCheckbox}
            className={styles["childCheckbox"]}
          >
            Add Write Off
          </Checkbox>
          <Checkbox
            value="EditWriteOff"
            // style={Styles.childCheckbox}
            className={styles["childCheckbox"]}
          >
            Edit Write Off
          </Checkbox>
        </Box>
      </Checkbox.Group>

      <div className={styles["checkboxTop"]} />
      <Checkbox.Group
        // style={{ width: "100%" }}
        className={styles["checkboxWidth"]}
        onChange={onChange}
      >
        <Box
          // display="flex" flexDirection="column"
          className={styles["Boxcheck"]}
        >
          <Checkbox value="Reports">
            <span
              className={styles["parentCheckbox"]}
              // style={Styles.parentCheckBox}
            >
              Reports
            </span>
          </Checkbox>
          <Checkbox
            value="CompleteReport"
            // style={Styles.childCheckbox}
            className={styles["childCheckbox"]}
          >
            Complete Report
          </Checkbox>
          <Checkbox
            value="Credit Policy"
            // style={Styles.childCheckbox}
            className={styles["childCheckbox"]}
          >
            Credit Policy
          </Checkbox>
          <Checkbox
            value="Balance Sheet Format"
            // style={Styles.childCheckbox}
            className={styles["childCheckbox"]}
          >
            Balance Sheet Format
          </Checkbox>
        </Box>
      </Checkbox.Group>
      <div className={styles["checkboxTop"]} />
      <Checkbox.Group className={styles["checkboxWidth"]} onChange={onChange}>
        <Box className={styles["Boxcheck"]}>
          <Checkbox value="Audit rail">
            <span className={styles["parentCheckbox"]}> Audit Trail</span>
          </Checkbox>
          <Checkbox value="UserActivity" className={styles["childCheckbox"]}>
            User Activity
          </Checkbox>
          <Checkbox
            value="UserLoginHistory"
            className={styles["childCheckbox"]}
          >
            User Login History
          </Checkbox>
          <Checkbox
            value="CurrentlyLoggedinUsers"
            className={styles["childCheckbox"]}
          >
            Currently Logged in Users
          </Checkbox>
        </Box>
      </Checkbox.Group>
    </>
  );
};

export default CheckBoxesList;
