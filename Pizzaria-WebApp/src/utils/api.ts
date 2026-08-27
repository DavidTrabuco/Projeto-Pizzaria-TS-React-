export type ResultadoApi<T> =
    | { ok: true; dados: T }
    | { ok: false; status: number; mensagem: string };

/**
 * Extrai a mensagem de erro de um corpo de resposta da API.
 *
 * O Nest devolve { message, error, statusCode } nas exceptions, sendo que
 * `message` vira um array quando o ValidationPipe rejeita o DTO. Alguns
 * endpoints ainda respondem no formato antigo { mensagem }.
 */
export function extrairMensagem(corpo: unknown): string {
    if (!corpo || typeof corpo !== 'object') return '';
    const c = corpo as Record<string, unknown>;

    if (Array.isArray(c.message)) return String(c.message[0] ?? '');
    if (typeof c.message === 'string') return c.message;
    if (typeof c.mensagem === 'string') return c.mensagem;

    return '';
}

/**
 * Normaliza a resposta do fetch: `ok` reflete o status HTTP, e o erro vem
 * sempre com uma mensagem legível.
 *
 * Não trate 2xx como sucesso sozinho sem passar por aqui — foi exatamente
 * isso que fazia a tela de senha exibir "alterada com sucesso" para uma
 * operação que a API tinha recusado.
 */
export async function lerResposta<T>(resposta: Response): Promise<ResultadoApi<T>> {
    let corpo: unknown = null;
    try {
        corpo = await resposta.json();
    } catch {
        corpo = null;
    }

    if (resposta.ok) {
        return { ok: true, dados: corpo as T };
    }

    return {
        ok: false,
        status: resposta.status,
        mensagem: extrairMensagem(corpo),
    };
}
