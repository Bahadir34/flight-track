import React, { useEffect } from "react";
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useDispatch, useSelector } from "react-redux";
import getIcon from "../../utils/getIcon";
import { open } from "../../redux/slices/detailSlice";
import AirportMarker from "../../components/marker/airport-marker";

const Map = () => {
  const dispatch = useDispatch();
  const { flights } = useSelector((store) => store.flights);
  const { isLoading, info, route } = useSelector((store) => store.detail);
  console.log(
    info && info.airport.origin.position.latitude,
    info && info.airport.origin.position.longitude
  );

  return (
    <MapContainer
      center={[38.960621, 35.452065]}
      zoom={6}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {isLoading ? null : (
        <Polyline pathOptions={{ dashArray: true }} positions={route} />
      )}

      {!isLoading && info && (
        <AirportMarker info={info.airport.origin} title={"Take-off"} />
      )}

      {!isLoading && info && (
        <AirportMarker info={info.airport.destination} title={"Landing"} />
      )}

      {flights.map((flight, key) => (
        <Marker
          key={key}
          position={[flight.lat, flight.lon]}
          icon={getIcon(
            flight.direction,
            flight.flightId === info?.identification?.id,
            info?.identification?.id
          )}
        >
          <Popup>
            <div className="popup">
              <span>Code : {flight.callsign}</span>
              <button onClick={() => dispatch(open(flight.flightId))}>
                Detail
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default Map;
