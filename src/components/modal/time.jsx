import React from "react";
import { formatDate } from "../../utils/formatData";

const Time = ({ timeData }) => {
  console.log(timeData);
  return (
    <div className="time">
      <div>
        <span className="title">Planned</span>
        <span>{formatDate(timeData?.scheduled?.departure)}</span>
      </div>
      <div>
        <span className="title">Planned</span>
        <span>{formatDate(timeData?.scheduled?.arrival)}</span>
      </div>
      <div>
        <span className="title">Real</span>
        <span>{formatDate(timeData?.real?.departure)}</span>
      </div>
      <div>
        <span className="title">Estimated</span>
        <span>{formatDate(timeData?.estimated?.arrival)}</span>
      </div>
    </div>
  );
};

export default Time;
