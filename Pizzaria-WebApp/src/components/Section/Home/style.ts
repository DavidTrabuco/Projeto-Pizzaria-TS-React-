import RestaurantHome from "../../../share/Photo/RestaurantHome.jpg";

export const HomeStyles = {

    section: `
        relative w-full min-h-svh
        flex items-end
        overflow-hidden
    `,
    bgScale: `
        absolute inset-0
        animate-background-scale
    `,
    sectionBackground: {
        backgroundImage: `linear-gradient(to top, rgba(20,12,9,0.96) 0%, rgba(20,12,9,0.7) 45%, rgba(20,12,9,0.45) 100%), url(${RestaurantHome})`,
       
        backgroundSize: "cover", 
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        
    },

    content: `
        relative z-10
        w-full max-w-6xl mx-auto
        px-6 lg:px-8 lg:pb-32 mb-32
        flex flex-col items-start gap-6
        
    `,

    title: `
        font-display text-massa
        text-[clamp(2.75rem,8vw,5.5rem)] leading-none tracking-tight
        max-w-3xl
        animate-fade-up delay-1
    `,

    lead: `
        text-massa-suave text-lg max-w-xl
        animate-fade-up delay-2
    `,

    buttonGroup: `
        flex flex-col sm:flex-row gap-3 mt-2 w-full sm:w-auto
        animate-fade-up delay-3
    `,

    buttonOrder: `
        inline-flex items-center justify-center
        h-12 px-7
        bg-brasa text-tinta font-semibold text-base
        rounded-xl
        transition-colors duration-200
        hover:bg-brasa-forte
        active:translate-y-px
    `,

    buttonOpenMenu: `
        inline-flex items-center justify-center
        h-12 px-7
        border border-massa-apagada text-massa font-semibold text-base
        rounded-xl
        transition-colors duration-200
        hover:border-brasa hover:text-brasa-forte
        active:translate-y-px
    `,

    meta: `
        text-massa-apagada text-sm
        animate-fade-up delay-4
    `,
}
