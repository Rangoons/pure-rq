import { useState, useRef } from "react";
import { usePokemonIds, usePokemonWebSocketUpdates } from "./api/usePokemon";
import { MemoizedPokemonListItem } from "./PokemonListItem";
import { mockWebSocket } from "./api/mockWebSocket";

export const PokemonList = () => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const { data: pokemonIds } = usePokemonIds();
  const [isWebSocketActive, setIsWebSocketActive] = useState(false);

  // Subscribe to websocket updates
  usePokemonWebSocketUpdates();

  const handleToggleWebSocket = () => {
    if (isWebSocketActive) {
      mockWebSocket.stop();
      setIsWebSocketActive(false);
    } else {
      mockWebSocket.start();
      setIsWebSocketActive(true);
    }
  };

  if (pokemonIds) {
    return (
      <div>
        <div style={{ padding: "10px", background: "#e0e0e0", marginBottom: "10px" }}>
          <strong>PokemonList Render Count:</strong> {renderCount.current}
        </div>
        <div style={{ marginBottom: "20px" }}>
          <button onClick={handleToggleWebSocket}>
            {isWebSocketActive
              ? "🛑 Stop Mock WebSocket"
              : "🚀 Start Mock WebSocket"}
          </button>
          {isWebSocketActive && (
            <span style={{ marginLeft: "10px", color: "green" }}>
              ● Live updates active
            </span>
          )}
        </div>
        <ul>
          {pokemonIds.map((id) => (
            <MemoizedPokemonListItem key={id} pokemonId={id} />
          ))}
        </ul>
      </div>
    );
  }
};
