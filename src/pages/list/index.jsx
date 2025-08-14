import { Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { open } from "../../redux/slices/detailSlice";
import ReactPaginate from "react-paginate";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const List = () => {
  const { isLoading, error, flights } = useSelector((store) => store.flights);
  const navigate = useNavigate();

  const [start, setStart] = useState(0);
  const perPage = 12;
  const end = start + perPage;

  let currentFlights = flights.slice(start, end);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setStart(perPage * e.selected);
  };

  return (
    <div className="list-container">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Code</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Altitude</th>
            <th>Speed</th>
            <th>Angle</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {isLoading
            ? new Array(10).fill("").map((item) => (
                <tr>
                  <th></th>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
              ))
            : currentFlights.map((flight) => (
                <tr>
                  <th>{flight.flightId}</th>
                  <td>{flight.callsign}</td>
                  <td>{flight.lat}</td>
                  <td>{flight.lon}</td>
                  <td>{flight.altitude} ft</td>
                  <td>{flight.speed} </td>
                  <td>
                    {flight.direction}
                    <sup>°</sup>
                  </td>

                  <td>
                    <button
                      onClick={() => {
                        dispatch(open(flight.flightId));

                        navigate("/");
                      }}
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
        </tbody>
      </Table>

      <ReactPaginate
        breakLabel="..."
        nextLabel=">"
        onPageChange={(e) => {
          handleChange(e);
        }}
        pageRangeDisplayed={5}
        pageCount={Math.ceil(flights.length / perPage)}
        previousLabel="<"
        renderOnZeroPageCount={null}
        className="pagination"
        pageClassName="page-item"
        previousClassName="page-item"
        nextClassName="page-item"
        pageLinkClassName="page-link"
        previousLinkClassName="page-link"
        nextLinkClassName="page-link"
        activeClassName="active"
      />
    </div>
  );
};

export default List;
