import { useState, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { PokemonList } from "./PokemonList";

function App() {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <>
      <div style={{ padding: "10px", background: "#f0f0f0", marginBottom: "10px" }}>
        <strong>App Render Count:</strong> {renderCount.current}
      </div>
      Hello
      <PokemonList />
    </>
  );
}

export default App;
