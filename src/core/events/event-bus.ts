// src/core/events/event-bus.ts
export interface EventBus {
  on<T extends { type: string }>(type: T["type"], handler: (event: T) => Promise<void> | void): void;
  emit<T extends { type: string }>(event: T): Promise<void>;
}