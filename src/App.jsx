import { BrowserRouter, Route, Routes } from "react-router-dom";
import Map from "./pages/map";
import List from "./pages/list";
import Header from "./components/header";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getFlights } from "./redux/actions";
import Modal from "./components/modal";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const interval = setInterval(() => dispatch(getFlights()), 3000);

    return () => interval.close();
  }, []);
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Map />} />
          <Route path="/list" element={<List />} />
        </Routes>
        <Modal />
      </main>
    </BrowserRouter>
  );
};

export default App;
