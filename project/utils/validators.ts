export function validateEmail(v: string) {
  return /\S+@\S+\.\S+/.test(v);
}

export function validatePassword(p: string) {
  return typeof p === "string" && p.length >= 6;
}