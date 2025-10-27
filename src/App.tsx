import { createContext, useState } from "react";
import logo from "./logo.svg";
import A from "./components/A";
import Home from "./components/Home";
import Focus from "./components/Focus";
import Colors from "./components/Colors";
import Transition from "./components/Transition";
import Posts from "./components/Posts";
import Counter from "./components/Counter";

const themes = {
  light: {
    color: "black",
    background: "white",
  },
  dark: {
    color: "white",
    background: "black",
  },
};

export const SiteTheme = createContext(themes.light);

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  return (
    <div className="container">
      <div className="form-check form-switch">
        <input
          className="form-check-input"
          type="checkbox"
          role="switch"
          id="flexSwitchCheckDefault"
          onChange={() => setDarkMode(!darkMode)}
        />
        <label className="form-check-label" htmlFor="flexSwitchCheckDefault">
          Dark mode
        </label>
      </div>
      <SiteTheme.Provider value={darkMode ? themes.dark : themes.light}>
        <A />
      </SiteTheme.Provider>
      <br />
      <br />
      <br />
      <Home />
      <br />
      <br />
      <br />
      <Focus />
      <br />
      <br />
      <br />
      <Colors />
      <br />
      <br />
      <br />
      <Transition />
      <br />
      <br />
      <br />
      <Posts />
      <br />
      <br />
      <br />
      <Counter />
    </div>
  );
}

export default App;
