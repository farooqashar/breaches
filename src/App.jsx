import React, { useState, useEffect } from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import DataTypes from "./pages/dataTypes.jsx";
import Breaches from "./pages/breaches.jsx";

import "./App.css";

function App() {
  const [breaches, setBreaches] = useState();
  const [dataTypes, setDataTypes] = useState([]);

  useEffect(() => {
    fetch("https://haveibeenpwned.com/api/v3/dataclasses")
      .then((response) => response.json())
      .then((data) => setDataTypes(data));
  }, []);

  useEffect(() => {
    fetch("https://haveibeenpwned.com/api/v3/breaches")
      .then((response) => response.json())
      .then((data) => setBreaches(data));
  }, []);

  return (
    <div>
      <BrowserRouter>
        <Switch>
          <Route path="/" exact component={Home} />
          <Route
            path="/breaches"
            exact
            render={(props) => <Breaches {...props} breaches={breaches} />}
          />

          <Route
            path="/datatypes"
            exact
            render={(props) => <DataTypes {...props} dataTypes={dataTypes} />}
          />
        </Switch>
      </BrowserRouter>
    </div>
  );
}

export default App;
