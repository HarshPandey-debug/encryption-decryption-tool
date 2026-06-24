import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import EncryptTool from "./components/EncryptTool";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/encrypt" element={<EncryptTool />} />
      </Routes>
    </Router>
  );
};

export default App;
