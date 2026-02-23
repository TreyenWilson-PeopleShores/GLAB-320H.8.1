import { Route, Routes } from "react-router-dom";
import Nav from "./components/nav.jsx";
import Main from "./pages/main.jsx";
import Currencies from "./pages/currencies.jsx";
import Price from "./pages/price.jsx";

export default function App() {
  return (
    <div className="App">
      <Nav />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/currencies" element={<Currencies />} />
        <Route path="/price/:symbol" element={<Price />} />
      </Routes>
    </div>
  );
}