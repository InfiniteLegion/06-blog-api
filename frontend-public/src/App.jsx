import "./App.css";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { Outlet } from "react-router";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Outlet />

      <Footer />
    </div>
  );
}

export default App;
