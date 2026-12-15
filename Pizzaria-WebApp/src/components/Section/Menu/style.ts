export const MenuStyles = {

    section: `
        px-4 sm:px-8
        py-16 pt-36
    `,
    sectionBg: { background: "linear-gradient(135deg, #0f0500 0%, #1a0800 30%, #2d1200 60%, #0a0300 100%)" },

    header: `
        text-center max-w-xl mx-auto mb-12
        animate-fade-up delay-1
    `,

    label: `
        text-brasa text-sm
         pb-1 mb-4 inline-block
        hover:brightness-125
        transition-all duration-200
    `,

    title: `
        text-massa font-display
        text-3xl font-bold mb-4

    `,

    description: "text-massa-suave text-sm leading-relaxed",

    grid: `
        grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3
        gap-4 sm:gap-8
        max-w-6xl mx-auto
        animate-fade-up delay-2
    `,

    card: `
        bg-forno-elevado border border-borda-brasa rounded-lg sm:rounded-xl overflow-hidden
        transition-all duration-300


        hover:border hover:border-brasa
        group
    `,

    cardImageWrapper: "w-full aspect-[4/3] overflow-hidden",

    cardImage: `
        w-full h-full object-cover brightness-90
        transition-all duration-500
        group-hover:brightness-110
    `,

    cardBody: "p-3 sm:p-5",

    cardName: `
        text-massa text-sm sm:text-lg font-semibold mb-1
        transition-colors duration-300
        group-hover:text-brasa-forte
    `,

    cardMeta: "text-massa-suave text-sm mb-2 sm:mb-4 hidden sm:block",

    pricing: "flex items-center gap-2 sm:gap-3 mb-3 sm:mb-5",

    price: `
        text-brasa text-sm sm:text-lg font-bold
        transition-colors duration-300
        group-hover:text-brasa-forte
    `,

    oldPrice: "text-massa-apagada text-sm sm:text-sm line-through hidden sm:inline",

    button: `
        bg-brasa hover:bg-brasa-forte

        active:translate-y-px
        text-tinta text-sm sm:text-sm font-semibold
        px-3 sm:px-6 py-1.5 sm:py-2 rounded
        w-full sm:w-auto
        transition-all duration-300
    `,

    buttonLogin: `
        block rounded-full
        bg-transparent border border-borda-brasa
        px-6 py-2.5
        text-sm font-semibold text-massa
        transition-all duration-300
        hover:border-brasa hover:text-brasa-forte

        cursor-pointer mt-4 mx-auto
    `,
}
