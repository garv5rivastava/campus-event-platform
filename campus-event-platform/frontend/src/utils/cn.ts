// Joins class names and skips empty ones.
// cn("btn", isActive && "btn-active")  ->  "btn btn-active" or "btn"
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
