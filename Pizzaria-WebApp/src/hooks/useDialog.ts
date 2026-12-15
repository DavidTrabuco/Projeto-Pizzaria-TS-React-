import { useEffect, useRef } from 'react';

const FOCAVEIS = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Comportamento padrão de diálogo modal: fecha com Esc, prende o foco dentro,
 * trava a rolagem da página e devolve o foco ao elemento que abriu.
 */
export function useDialog<T extends HTMLElement>(aberto: boolean, aoFechar: () => void) {
    const ref = useRef<T>(null);
    const fecharRef = useRef(aoFechar);
    fecharRef.current = aoFechar;

    useEffect(() => {
        if (!aberto) return;
        const anterior = document.activeElement as HTMLElement | null;
        const overflowAnterior = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        ref.current?.querySelector<HTMLElement>(FOCAVEIS)?.focus();

        const aoTeclar = (e: KeyboardEvent) => {
            if (e.key === 'Escape') { fecharRef.current(); return; }
            if (e.key !== 'Tab' || !ref.current) return;
            const itens = [...ref.current.querySelectorAll<HTMLElement>(FOCAVEIS)];
            if (itens.length === 0) return;
            const primeiro = itens[0];
            const ultimo = itens[itens.length - 1];
            if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
            else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
        };
        document.addEventListener('keydown', aoTeclar);
        return () => {
            document.removeEventListener('keydown', aoTeclar);
            document.body.style.overflow = overflowAnterior;
            anterior?.focus?.();
        };
    }, [aberto]);

    return ref;
}
