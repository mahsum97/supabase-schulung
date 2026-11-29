// Platzhalter für Übungen, die noch nicht gelöst sind.
// Die App fängt diesen Fehler ab und zeigt "Offen" an, statt abzustürzen.
export class TodoError extends Error {}

export function todo(task) {
  throw new TodoError(`Aufgabe ${task} ist noch offen.`)
}
