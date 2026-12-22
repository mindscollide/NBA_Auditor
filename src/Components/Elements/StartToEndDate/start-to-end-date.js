import React from "react";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import styles from "../field.module.css";

const StartToEndDate = ({
  label,
  width,
  size,
  change,
  DateRange,
  startvalue,
  endvalue,
  required,
}) => {
  const { RangePicker } = DatePicker;
  let dateFormat = "DD-MM-YYYY";
  const picker = (e, dateStr) => {
    const date = {
      name: "dater",
      // Auditor: RangePicker gives [start, end]. NBA_MAIN's copy returns them
      // swapped and each MAIN page swaps them back; the Auditor's pages use
      // startDate as DateFrom, so the order is fixed here instead.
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
    <div className={label ? styles.wrapper : undefined}
      style={{ display: "flex", alignItems: "center" }}>
      {label ? <span className={styles.floatingLabel}>{label}</span> : null}
      <RangePicker
        disabledDate={DateRange ? disabledDate : false}
        onChange={picker}
        value={
          startvalue && endvalue
            ? [dayjs(startvalue, dateFormat), dayjs(endvalue, dateFormat)]
            : null
        }
        format={dateFormat}
        size={size}
        // callers pass e.g. "100%!important", which is not a valid inline style
        // value (the browser drops it); keep just the width, default full width
        style={{ width: width ? String(width).replace("!important", "").trim() : "100%" }}
        required={required}
      />
    </div>
  );
};

export default StartToEndDate;
