import React from "react";
import { Marker, Popup } from "react-leaflet";

const AirportMarker = ({ info, title }) => {
  return (
    <Marker position={[info.position.latitude, info.position.longitude]}>
      <Popup>
        <div className="airport-marker">
          <span className="marker-title">{title}</span>
          <span>{info.name}</span>
          <div className="positions">
            <span>{info.position.country.name} / </span>
            <span>{info.position.region.city}</span>
          </div>
        </div>
      </Popup>
    </Marker>
  );
};

export default AirportMarker;
