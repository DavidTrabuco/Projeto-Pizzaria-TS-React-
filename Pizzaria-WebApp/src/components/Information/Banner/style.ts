export const BannerStyles = {

    container: `
        fixed bottom-4 left-1/2 -translate-x-1/2 z-40
        w-[calc(100%-2rem)] max-w-3xl
        flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4
        bg-forno-elevado
        border border-borda-brasa rounded-2xl
        px-5 py-4
        shadow-flutuante
        animate-fade-up
    `,

    icon: "shrink-0 text-brasa-forte hidden sm:block",

    textWrapper: "flex-1 text-massa text-sm leading-relaxed",

    title: "text-massa font-semibold text-sm mb-0.5",

    message: "text-massa-suave",

    closeButton: `
        shrink-0 h-11 px-5
        bg-brasa text-tinta
        text-sm font-semibold
        rounded-xl
        transition-colors duration-200
        hover:bg-brasa-forte active:translate-y-px
        cursor-pointer
    `,
}
