/**
 * Remove tags HTML e os caracteres `<`/`>` remanescentes de um texto livre.
 * Usado em campos de entrada pública (nome, contato, endereço) pra impedir
 * que payloads tipo `<img src=x onerror=...>` cheguem intactos ao banco.
 */
export function sanitizarTexto(valor: string): string {
  return valor
    .replace(/<[^>]*>/g, '')
    .replace(/[<>]/g, '')
    .trim();
}
