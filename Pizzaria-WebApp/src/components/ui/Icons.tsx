import type { SVGProps } from "react";

// Ícones em traço único (1.75px), herdam a cor do texto.
const base = (props: SVGProps<SVGSVGElement>) => ({
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...props,
});

export const IconCarrinho = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M3 4h2l2.2 11h10.6L20 8H6.2" /><circle cx="9" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></svg>
);
export const IconFechar = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IconAviso = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M12 4l9 16H3L12 4z" /><path d="M12 10v4M12 17.2v.1" /></svg>
);
export const IconOlho = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="2.8" /></svg>
);
export const IconOlhoFechado = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M4 4l16 16M9.9 5.8A9.6 9.6 0 0112 5.5c6.4 0 10 6.5 10 6.5a17 17 0 01-3.1 3.9M6.2 7.6A16.6 16.6 0 002 12s3.6 6.5 10 6.5c1.6 0 3-.4 4.2-1" /></svg>
);
export const IconMais = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconMenos = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M5 12h14" /></svg>
);
export const IconSeta = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M6 9l6 6 6-6" /></svg>
);
export const IconVoltar = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const IconAjuda = (p: SVGProps<SVGSVGElement>) => (
    <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.6 2.6 0 015 .9c0 1.7-2.5 2.1-2.5 3.6M12 17.2v.1" /></svg>
);
