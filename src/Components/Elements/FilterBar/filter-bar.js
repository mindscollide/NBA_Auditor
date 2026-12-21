import React, { useState } from "react";
import { Select } from 'antd'
import "./filter.css";
const { Option } = Select;

const FilterBar = ({
  change,
  Options,
  placeholder,
  defaultValue
}) => {
  return (
    <>
     <Select
    onChange={(value) => change(value)} 
    suffixIcon = { <i className="icon-list icon-size-one IconStyle"></i>}
    // style={Style.FieldStyle}
    className="FieldStyle"
    placeholder={placeholder}
    defaultValue={defaultValue}
    optionFilterProp="children"
    filterOption={(input, option) =>
      option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
    }
  >
    {Options?Options.map((item,index) => {
                return <Option key={index} value={item.value}>{item.title}</Option>;
              }):null}
  </Select>
    </>
  );
};

// const Style = {
//     IconStyle:{
//         color:"white",
//     },
//     FieldStyle:{
//         color:"white",
//         width: 240,
//     }
// }

export default FilterBar;
