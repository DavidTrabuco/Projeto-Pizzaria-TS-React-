export const AppPromotionStyles = {

    section: `
        flex flex-col lg:flex-row items-center
        px-10 py-16 pt-36
        gap-16 min-h-screen
    `,
    sectionBg: { background: "linear-gradient(135deg, #0f0500 0%, #1a0800 30%, #2d1200 60%, #0a0300 100%)" },

    left: `
        flex flex-col
        w-full lg:w-1/2
        animate-fade-up delay-1
    `,

    badge: `
        text-[#f5c518] text-sm
        mb-4
    `,

    title: `
        text-transparent bg-clip-text bg-gradient-to-r from-white to-yellow-200
        text-4xl lg:text-5xl font-bold leading-tight
        mb-5
    `,

    description: "text-[#a0a0a0] text-sm leading-relaxed mb-6",

    list: "flex flex-col gap-2 mb-6",

    listItem: `
        flex items-center gap-2
        text-[#cccccc] text-sm
        transition-colors duration-200 hover:text-massa
    `,

    listIcon: "text-[#f5c518]",

    cta: "text-[#a0a0a0] text-sm mb-5",

    buttons: "flex gap-4",

    btn: `
        flex items-center gap-3
        bg-[#111111] border border-[#333333]
        px-5 py-3 rounded-xl
        text-massa
        transition-all duration-300
        hover:border-[#f5c518] hover:bg-[#1a1a1a]

        active:translate-y-px
    `,

    btnLabel: "flex flex-col leading-none",
    btnSub: "text-[10px] text-[#a0a0a0] font-normal",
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
