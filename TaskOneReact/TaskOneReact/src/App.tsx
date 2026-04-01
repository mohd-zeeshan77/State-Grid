import { Link, Route, Routes } from "react-router-dom";
import "./App.css";
import State from "./states";

function App() {
  return (
    <div>
      <Link to="/" className="text-white!">
        State
      </Link>
      <Routes>
        <Route index element={<State />} />
      </Routes>
    </div>
  );
}

export default App;
