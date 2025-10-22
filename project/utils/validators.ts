export function validateEmail(v: string) {
  return /\S+@\S+\.\S+/.test(v);
}

export function validatePassword(p: string) {
  if (typeof p !== "string" || p.length < 6) {
    return false;
  }
  const hasUppercase = /[A-Z]/.test(p);
  const hasNumber = /[0-9]/.test(p);
  return hasUppercase && hasNumber;
}