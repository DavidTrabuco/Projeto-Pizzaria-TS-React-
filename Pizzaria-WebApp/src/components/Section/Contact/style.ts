export const ContactStyles = {

    section: `
        px-10 py-16 pt-36
    `,
    sectionBg: { background: "linear-gradient(135deg, #0f0500 0%, #1a0800 30%, #2d1200 60%, #0a0300 100%)" },

    header: `
        text-center max-w-xl mx-auto mb-12
        animate-fade-up delay-1
    `,

    title: `
        text-massa font-display
        text-4xl font-bold mb-3

    `,

    subtitle: "text-massa text-sm leading-relaxed",

    grid: `
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
        gap-6 max-w-5xl mx-auto mb-14
        animate-fade-up delay-2
    `,

    card: `
        flex flex-col gap-1
        border border-gray-200/20 rounded-xl
        p-6
        bg-forno-elevado backdrop-blur-sm
        transition-all duration-300


        hover:border-brasa/50
    `,

    cardLabel: "text-massa text-sm font-bold",
    cardInfo: "text-massa text-sm font-medium",
    cardHours: "text-massa text-sm",

    cardLink: `
        text-brasa-forte text-sm font-semibold mt-2 w-fit
        hover:underline hover:text-brasa-forte
        transition-colors duration-200
    `,

    social: "text-center max-w-xl mx-auto mb-12",

    socialTitle: `
        text-transparent bg-clip-text bg-gradient-to-r from-white to-yellow-200
        text-xl font-bold mb-5
    `,

    socialLinks: "flex justify-center flex-wrap gap-4",

    socialLink: `
        flex items-center gap-2
        border border-gray-50/50 rounded-full
        px-5 py-2
        text-sm font-medium text-massa
        transition-all duration-300
        hover:border-[#f5c518] hover:bg-yellow-500/10

        active:translate-y-px
    `,

    footer: "text-center text-massa-suave text-sm flex flex-col gap-1",
}
