export interface PokemonUpdate {
  id: number;
  height?: number;
  weight?: number;
}

type UpdateCallback = (update: PokemonUpdate) => void;

class MockWebSocket {
  private intervalId: number | null = null;
  private listeners: Set<UpdateCallback> = new Set();
  private isRunning = false;

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    console.log("🚀 Mock WebSocket started");

    this.intervalId = setInterval(() => {
      // Generate random update for Pokemon 1-5 (matching the loaded Pokemon)
      const randomId = Math.floor(Math.random() * 14) + 1; // Pokemon IDs 1-5
      const updateType = Math.random() > 0.5 ? "height" : "weight";

      const update: PokemonUpdate = {
        id: randomId,
      };

      if (updateType === "height") {
        update.height = Math.floor(Math.random() * 20) + 1; // Random height 1-20
      } else {
        update.weight = Math.floor(Math.random() * 100) + 1; // Random weight 1-100
      }

      console.log("📡 Mock WebSocket update:", update);

      // Notify all listeners
      this.listeners.forEach((callback) => callback(update));
    }, 100);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      this.isRunning = false;
      console.log("🛑 Mock WebSocket stopped");
    }
  }

  subscribe(callback: UpdateCallback) {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  isActive() {
    return this.isRunning;
  }
}

export const mockWebSocket = new MockWebSocket();
