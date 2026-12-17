import { PRIORITES } from "./validation.js";

export function filtrer(tickets, priorite) {
  if (!PRIORITES.includes(priorite)) {
    throw new Error(`la priorité doit être : ${PRIORITES.join(", ")}`);
  }
  return tickets.filter((ticket) => ticket.priorite === priorite);
}
