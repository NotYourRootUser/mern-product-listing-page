import { Route, Routes } from "react-router-dom";
import ProductListing from "./pages/ProductListing/ProductListing.jsx";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductListing />} />
      <Route path="/productlisting/:id" element={<ProductListing />} />
    </Routes>
  );
}

export default App;