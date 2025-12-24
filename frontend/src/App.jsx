import "./App.css";
import CustomeRoutes from "./routing/CustomeRoutes";
import { BrowserRouter as Router } from "react-router-dom";

function App() {
  return (
    <>
      <Router>
        <CustomeRoutes />
      </Router>
    </>
  );
}

export default App;
