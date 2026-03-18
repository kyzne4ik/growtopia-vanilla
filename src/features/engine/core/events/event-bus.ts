export const eventBus = {
  events: new Map<string, Function[]>(),

  on(eventName: string, cb: Function) {
    console.log(`[eb-on]: ${eventName}`);

    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    const handlers = this.events.get(eventName)!;
    handlers.push(cb);
  },

  emit(eventName: string, ...data: any[]) {
    console.log(`[eb-emit]: ${eventName} ->`, this.events);
    if (!this.events.has(eventName)) return;
    this.events.get(eventName)?.forEach((cb) => cb(...data));
  },
};
