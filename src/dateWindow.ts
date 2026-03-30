export function isWithinWindow(date: string, from: string, to: string): boolean {
  return date >= from && date <= to;
}
