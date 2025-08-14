import { Plane } from "lucide-react";
import React from "react";

const Aircraft = ({ aircraftData }) => {
  return (
    <div className="aircraft">
      <div className="aircraft-icon">
        <Plane />
      </div>

      <div>
        <p>
          <span className="title">Plain Type</span>
          <span>{aircraftData?.model?.text}</span>
        </p>
        <div>
          <p>
            <span className="title">Tail Code</span>
            <span>{aircraftData?.registration}</span>
          </p>
          <p>
            <span className="title">Country ID</span>
            <span>{aircraftData?.countryId}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Aircraft;
