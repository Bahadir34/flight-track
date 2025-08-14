import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const { flights } = useSelector((store) => store.flights);

  return (
    <header>
      <Link to={"/"} className="logo">
        <img src="/radar-icon.png" alt="radar-icon" width={40} />
        <h2>Radar</h2>
      </Link>
      <nav>
        <NavLink to={"/"}>
          <button>Map </button>
        </NavLink>

        <NavLink to={"/list"}>
          <button>List </button>
        </NavLink>
      </nav>
      <h5>Found {flights.length} flight</h5>
    </header>
  );
};

export default Header;
