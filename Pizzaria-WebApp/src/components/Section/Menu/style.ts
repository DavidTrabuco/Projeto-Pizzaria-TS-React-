export const MenuStyles = {

    section: "px-4 sm:px-8 pb-20 pt-36",
    sectionBg: { background: "var(--color-forno)" },

    header: "text-center max-w-xl mx-auto mb-12 flex flex-col items-center gap-4 animate-fade-up delay-1",

    title: "text-massa text-[clamp(2.25rem,5vw,3.25rem)] leading-tight",

    description: "text-massa-suave text-base leading-relaxed max-w-prose",

    grid: `
        grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3
        gap-4 sm:gap-6
        max-w-6xl mx-auto p-0 list-none
        animate-fade-up delay-2
    `,

    card: `
        flex flex-col
        bg-forno-elevado border border-borda-brasa rounded-[20px] overflow-hidden
        transition-colors duration-200
        hover:border-brasa
    `,

    cardImageWrapper: "w-full aspect-[4/3] overflow-hidden",

    cardImage: "w-full h-full object-cover",

    cardBody: "flex flex-col flex-1 p-4 sm:p-5",

    cardName: "text-massa font-display text-xl leading-snug mb-1 break-words",

    cardMeta: "text-massa-suave text-sm mb-3",

    pricing: "flex items-baseline gap-3 mb-4 mt-auto",

    price: "text-brasa text-xl font-bold tabular",

    oldPrice: "text-massa-apagada text-sm line-through tabular",

    button: `
        h-12 w-full px-5
        bg-brasa text-tinta text-sm font-semibold rounded-xl
        transition-colors duration-200
        hover:bg-brasa-forte active:translate-y-px
        cursor-pointer
    `,

    buttonLogin: `
        inline-flex items-center h-12 px-6
        rounded-xl border border-borda-brasa bg-transparent
        text-sm font-semibold text-massa
        transition-colors duration-200
        hover:border-brasa
    `,
}
