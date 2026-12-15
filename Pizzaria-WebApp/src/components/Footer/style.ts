export const FooterStyle = {

    footer: "pt-14 pb-0 mt-auto bg-forno-elevado border-t border-borda-brasa",

    grid: `
        grid gap-10 sm:grid-cols-2 lg:grid-cols-4
        max-w-6xl mx-auto px-6
    `,

    copyright: "text-center text-sm text-massa-apagada py-6 mt-10 border-t border-borda-brasa",

    hourBrand: "font-display text-xl text-massa leading-tight",
    hourSub: "text-sm text-massa-suave mb-3",
    hourSchedule: "text-sm text-massa",

    colTitle: "font-display text-base text-massa mb-3",

    colList: "flex flex-col list-none p-0 m-0",

    colLink: `
        inline-flex items-center min-h-11
        text-sm font-medium text-massa-suave
        hover:text-brasa-forte underline-offset-4 hover:underline
        transition-colors duration-200
    `,

    newsletterText: "text-sm text-massa-suave mb-3",

    newsletterInput: `
        w-full h-12 px-4 mb-3
        bg-forno border border-borda-brasa rounded-xl
        text-massa text-base placeholder:text-massa-apagada
        focus:outline-none focus:border-brasa focus:ring-2 focus:ring-brasa/30
    `,

    newsletterBtn: `
        h-12 px-6 rounded-xl
        bg-brasa text-tinta
        text-sm font-semibold
        transition-colors duration-200
        hover:bg-brasa-forte active:translate-y-px
        cursor-pointer
    `,
}
