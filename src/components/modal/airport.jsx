import React from "react";

const Airport = ({ airportData }) => {
  return (
    <div className="airport">
      <div>
        <h2>{airportData?.origin?.code?.iata}</h2>
        <h3>{airportData?.origin?.position?.region?.city}</h3>
        <span>
          {airportData?.origin?.timezone?.abbr}
          <br />
          {airportData?.origin?.timezone?.name}
        </span>
      </div>
      <div className="airport-icon">
        <img src="/plane.svg" alt="" />
      </div>
      <div>
        <h2>{airportData?.destination?.code?.iata}</h2>
        <h3>{airportData?.destination?.position?.region?.city}</h3>
        <span>
          {airportData?.destination?.timezone?.abbr}
          <br />
          {airportData?.destination?.timezone?.name}
        </span>
      </div>
    </div>
  );
};

export default Airport;
