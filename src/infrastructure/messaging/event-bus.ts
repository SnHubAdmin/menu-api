// src/infrastructure/messaging/event-bus.ts
import type { EventBus } from "@/core/events/event-bus";

type Handler<T> = (event: T) => Promise<void> | void;

export class InMemoryEventBus implements EventBus {
  private handlers = new Map<string, Handler<any>[]>();

  on<T extends { type: string }>(type: T["type"], handler: Handler<T>) {
    const list = this.handlers.get(type) ?? [];
    list.push(handler);
    this.handlers.set(type, list);
  }

  async emit<T extends { type: string }>(event: T) {
    const list = this.handlers.get(event.type) ?? [];
    for (const h of list) await h(event);
  }
}