export const AppPromotionStyles = {

    section: `
        flex flex-col lg:flex-row items-center
        px-10 py-16 pt-36
        gap-16 min-h-screen
    `,
    sectionBg: { background: "var(--color-forno)" },

    left: `
        flex flex-col
        w-full lg:w-1/2
        animate-fade-up delay-1
    `,

    badge: `
        text-brasa-forte text-sm
        mb-4
    `,

    title: `
        text-massa font-display
        text-4xl lg:text-5xl font-bold leading-tight
        mb-5
    `,

    description: "text-massa-suave text-sm leading-relaxed mb-6",

    list: "flex flex-col gap-2 mb-6",

    listItem: `
        flex items-center gap-2
        text-massa text-sm
        transition-colors duration-200 hover:text-massa
    `,

    listIcon: "text-brasa-forte",

    cta: "text-massa-suave text-sm mb-5",

    buttons: "flex gap-4",

    btn: `
        flex items-center gap-3
        bg-forno-elevado border border-borda-brasa
        px-5 py-3 rounded-xl
        text-massa
        transition-all duration-300
        hover:border-brasa hover:bg-forno-alto

        active:translate-y-px
    `,

    btnLabel: "flex flex-col leading-none",
    btnSub: "text-xs text-massa-suave font-normal",
    btnName: "text-sm font-bold",

    right: `
        flex justify-center lg:justify-end
        w-full lg:w-1/3
        animate-fade-up delay-3
    `,

    image: `
        w-64 lg:w-80 rounded-3xl object-cover
        ring-1 ring-white/10
        shadow-2xl
        transition-all duration-500

    `,
}
