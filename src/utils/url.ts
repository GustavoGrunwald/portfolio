const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function url(caminho: string) {
  return base + caminho;
}
