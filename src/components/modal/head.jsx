import React from "react";
import { useDispatch } from "react-redux";
import { close } from "../../redux/slices/detailSlice";

const Head = ({ info }) => {
  const dispatch = useDispatch();
  return (
    <div className="head">
      <div>
        <h3 title="Sign">{info?.identification?.callsign}</h3>
        <span title="Flight Number">
          {info?.identification?.number?.default || "?"}
        </span>
        <span title="Plane Type Code">
          {info?.aircraft?.model?.code || "?"}
        </span>
      </div>
      <div>
        <button onClick={() => dispatch(close())}>X</button>
      </div>
    </div>
  );
};

export default Head;
