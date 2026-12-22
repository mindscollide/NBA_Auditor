import React from "react";
import { DatePicker, Space, Typography } from "antd";
import styles from "./Startdate.module.css";
import dayjs from "dayjs";
const StartToEndDate = ({ label, width, size, change, DateRange ,startvalue,endvalue, className}) => {
  const { Text } = Typography;
  const { RangePicker } = DatePicker;
  let dateFormat = "DD-MM-YYYY"
  const picker = (e, dateStr) => {
    const date = {
      name: "dater",
      // RangePicker gives [start, end]; these were swapped, so every multi-day
      // range went to the backend as DateFrom > DateTO and returned no rows.
      startDate: dateStr[0] ? dateStr[0] : null,
      endDate: dateStr[1] ? dateStr[1] : null,
    };
    change(date, null);
  };
  const disabledDate = (value) => {
    // Can not select future dates
    return value && value > dayjs().endOf("day");
  };
  return (
    <div className={styles["Boxdate"]}>
      {label ? <Text 
      // style={{ width: "25%" }}
      className={styles["BoxWidth"]}
      >{label}</Text> : null}
      <RangePicker
        disabledDate={DateRange ? disabledDate : false}
        onChange={picker}
        value={startvalue && endvalue?[dayjs(startvalue, dateFormat), dayjs(endvalue, dateFormat)]:null}
        format={dateFormat}
        size={size}
        width={width}
        className={className}
        // style={{ width: `${width}`, marginLeft: "5px" }}
      />
    </div>
  );
};

export default StartToEndDate;
