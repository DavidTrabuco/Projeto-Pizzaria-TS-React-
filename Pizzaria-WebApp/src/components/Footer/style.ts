export const FooterStyle = {

    footer: "pt-10 pb-0 mt-auto",
    footerStyle: { background: "linear-gradient(to bottom, #0a0300 0%, #050100 100%)" },

    grid: `
        flex flex-row flex-wrap items-start
        gap-8 max-w-5xl mx-auto px-6
    `,

    bottomBar: "h-1 !bg-yellow-400 mt-8",

    copyright: "text-center text-sm !text-massa0 py-4",

    // --- Horários ---
    hourCard: `
        !bg-forno-elevado border border-borda-brasa !text-massa
        rounded-2xl p-6 w-[200px] shrink-0
        transition-all duration-300

    `,

    hourBrand: "font-bold text-lg leading-tight !text-massa",
    hourSub: "text-sm !text-red-200 mb-4",
    hourSchedule: "text-sm !text-massa mb-1",
    hourClosed: "text-sm underline font-semibold !text-massa mb-4",
    hourRating: "text-sm mt-4 font-semibold !text-massa",

    // --- Colunas de links ---
    colWrapper: "w-[150px] shrink-0",

    colTitle: `
        font-bold text-base mb-3
        border-b-2 !border-tomate pb-1 inline-block
        !text-massa
    `,

    colList: "space-y-2 mt-2 list-none p-0 m-0",

    colItem: `
        flex items-center gap-1
        text-sm !text-massa-apagada
        cursor-pointer
        transition-colors duration-200 hover:!text-massa-suave
    `,

    colArrow: "!text-tomate text-sm",

    colLink: `
        !text-massa-apagada no-underline
        hover:!text-brasa-forte hover:translate-x-0.5
        transition-all duration-200
    `,

    // --- Newsletter ---
    newsletterWrapper: "w-[220px] shrink-0",

    newsletterTitle: `
        font-bold text-base mb-3
        border-b-2 !border-tomate pb-1 inline-block
        !text-massa
    `,

    newsletterText: "text-sm !text-massa mb-3",

    newsletterInput: `
        w-full pb-2 mb-4
        !border-0 !border-b-2 !border-gray-300
        !bg-transparent !text-massa-apagada placeholder:!text-massa-suave
        text-sm
        focus:outline-none focus:!border-brasa
        transition-all duration-300
    `,

    newsletterBtn: `
        rounded-full
        bg-rose-600 text-tinta
        px-6 py-2.5
        text-sm font-semibold
        shadow-md
        transition-all duration-300
        hover:bg-rose-700


        active:translate-y-px cursor-pointer
    `,
}
