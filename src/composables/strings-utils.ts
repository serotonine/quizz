export function getInitials(str: string): string {
  const words = str.trim().split(/\s+/);
  return words.map((w)=>(w.charAt(0)).toUpperCase()).join('');
}
