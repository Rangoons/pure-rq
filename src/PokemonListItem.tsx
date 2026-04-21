import { memo, useRef } from "react";
import { usePokemonBasicInfo, usePokemonDimensions } from "./api/usePokemon";
import type { Pokemon } from "./models/Pokemon/pokemon";

export const PokemonListItem = ({
  pokemonId,
}: {
  pokemonId: Pokemon["id"];
}) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const { data: pokemon } = usePokemonBasicInfo(pokemonId);

  if (pokemon) {
    return (
      <li style={{
        listStyle: "none",
        marginBottom: "20px",
      }}>
        <div style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)",
          color: "white",
        }}>
          <div style={{
            background: "rgba(255, 255, 255, 0.2)",
            padding: "6px 12px",
            borderRadius: "6px",
            display: "inline-block",
            marginBottom: "12px",
            fontSize: "12px",
            fontWeight: "bold",
          }}>
            🔄 ListItem Renders: {renderCount.current}
          </div>
          <h3 style={{
            margin: "0 0 15px 0",
            fontSize: "24px",
            textTransform: "capitalize",
            fontWeight: "600",
          }}>
            {pokemon.name}
          </h3>
          <MemoizedPokemonDimensions pokemonId={pokemonId} />
        </div>
      </li>
    );
  }

  return <li>not found: {pokemonId}</li>;
};

const PokemonDimensions = ({ pokemonId }: { pokemonId: number }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const { data: dimensions } = usePokemonDimensions(pokemonId);

  if (!dimensions) return null;

  return (
    <div style={{
      background: "rgba(255, 255, 255, 0.95)",
      borderRadius: "10px",
      padding: "16px",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    }}>
      <div style={{
        background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        color: "white",
        padding: "6px 12px",
        borderRadius: "6px",
        display: "inline-block",
        marginBottom: "12px",
        fontSize: "12px",
        fontWeight: "bold",
      }}>
        🔄 Dimensions Renders: {renderCount.current}
      </div>
      <div style={{
        display: "flex",
        gap: "20px",
        color: "#333",
      }}>
        <div style={{ flex: 1 }}>
          <div style={{
            fontSize: "12px",
            color: "#666",
            marginBottom: "4px",
            fontWeight: "600",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}>
            Height
          </div>
          <div style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#764ba2",
          }}>
            {dimensions.height}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{
            fontSize: "12px",
            color: "#666",
            marginBottom: "4px",
            fontWeight: "600",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}>
            Weight
          </div>
          <div style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#764ba2",
          }}>
            {dimensions.weight}
          </div>
        </div>
      </div>
    </div>
  );
};

const MemoizedPokemonDimensions = memo(PokemonDimensions);
export const MemoizedPokemonListItem = memo(PokemonListItem);
