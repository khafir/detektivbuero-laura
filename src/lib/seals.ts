/** Puts each solved case on its own numbered slot. Ids without a usable number take the next free slot. */
export function assignSealSlots(solvedCaseIds: readonly string[], totalCases: number): boolean[] {
  const slots = Array.from({ length: Math.max(0, Math.floor(totalCases)) }, () => false);
  const unplaced: string[] = [];
  for (const id of new Set(solvedCaseIds)) {
    const index = Number(id.match(/\d+/)?.[0] ?? 0) - 1;
    if (slots[index] === false) slots[index] = true;
    else unplaced.push(id);
  }
  for (let i = 0; i < unplaced.length; i += 1) {
    const free = slots.indexOf(false);
    if (free === -1) break;
    slots[free] = true;
  }
  return slots;
}
