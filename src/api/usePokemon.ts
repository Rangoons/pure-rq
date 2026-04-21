import { useMemo, useEffect } from "react";
import type { Pokemon } from "../models/Pokemon/pokemon";
import { useQuery, useQueryClient, queryOptions } from "@tanstack/react-query";
import { mockWebSocket } from "./mockWebSocket";
export const POKEMON_QUERY_KEY = "pokemon" as const;

// Shared query options
export const pokemonQueryOptions = queryOptions({
  queryKey: [POKEMON_QUERY_KEY],
  staleTime: Infinity,
  queryFn: async () => {
    const listResponse = await fetch(
      "https://pokeapi.co/api/v2/pokemon?limit=15",
    );
    const listData = await listResponse.json();

    // Step 2: Fetch detailed data for each Pokemon in parallel
    const pokemonPromises = listData.results.map(
      async (pokemon: { name: string; url: string }) => {
        const response = await fetch(pokemon.url);
        const data = await response.json();
        return data as Pokemon;
      },
    );

    const pokemonArray = await Promise.all(pokemonPromises);

    // Step 3: Normalize into Record<id, Pokemon>
    const normalized: Record<number, Pokemon> = pokemonArray.reduce<
      Record<number, Pokemon>
    >((acc, pokemon) => {
      acc[pokemon.id] = pokemon;
      return acc;
    }, {});

    console.log(normalized);
    return normalized;
  },
});

export const usePokemonQuery = () => {
  return useQuery(pokemonQueryOptions);
};

export const usePokemon = () => {
  const { data, ...rest } = usePokemonQuery();
  const pokemon = useMemo(() => {
    if (!data) return [];
    return Object.values(data);
  }, [data]);
  return { data: pokemon, ...rest };
};

// Hook that only returns Pokemon IDs - only changes when Pokemon are added/removed
export const usePokemonIds = () => {
  return useQuery({
    ...pokemonQueryOptions,
    select: (data) =>
      Object.keys(data)
        .map(Number)
        .sort((a, b) => a - b),
  });
};

export const usePokemonById = (id: number) => {
  return useQuery({
    ...pokemonQueryOptions,
    select: (data: Record<number, Pokemon>) => data[id] ?? null,
  });
};

// Hook that only subscribes to basic Pokemon info (just name)
export const usePokemonBasicInfo = (id: number) => {
  return useQuery({
    ...pokemonQueryOptions,
    select: (data: Record<number, Pokemon>) => {
      const pokemon = data[id];
      if (!pokemon) return null;
      return {
        id: pokemon.id,
        name: pokemon.name,
      };
    },
  });
};

// Hook that only subscribes to Pokemon dimensions (height/weight)
export const usePokemonDimensions = (id: number) => {
  return useQuery({
    ...pokemonQueryOptions,
    select: (data: Record<number, Pokemon>) => {
      const pokemon = data[id];
      if (!pokemon) return null;
      return {
        height: pokemon.height,
        weight: pokemon.weight,
      };
    },
  });
};

// Hook to subscribe to websocket updates
export const usePokemonWebSocketUpdates = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubscribe = mockWebSocket.subscribe((update) => {
      // Update the Pokemon data in the cache
      queryClient.setQueryData<Record<number, Pokemon>>(
        [POKEMON_QUERY_KEY],
        (oldData) => {
          if (!oldData) return oldData;

          const pokemon = oldData[update.id];
          if (!pokemon) return oldData;

          return {
            ...oldData,
            [update.id]: {
              ...pokemon,
              ...(update.height !== undefined && { height: update.height }),
              ...(update.weight !== undefined && { weight: update.weight }),
            },
          };
        },
      );
    });

    return unsubscribe;
  }, [queryClient]);
};
