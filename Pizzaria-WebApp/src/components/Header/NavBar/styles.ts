export const NavBarStyles = {

    backgroundColor: `
        fixed top-0 left-0 right-0 z-50
        w-full
        bg-forno/90 backdrop-blur-md
        border-b border-borda-brasa/60
    `,

    default: `
        flex items-center justify-between gap-4
        mx-auto max-w-7xl
        px-4 sm:px-6 lg:px-8 h-20
    `,

    navCenter: `
        hidden md:flex
        items-center gap-6 lg:gap-8
    `,

    itemTheme: "text-massa-suave text-sm",

    itemMenuTheme: `
        inline-flex items-center min-h-11
        font-semibold text-base
        text-massa-suave hover:text-massa
        border-b-2 border-transparent
        transition-colors duration-200
    `,

    itemAtivo: `
        inline-flex items-center min-h-11
        font-semibold text-base
        text-massa
        border-b-2 border-brasa
    `,

    button: `
        hidden md:inline-flex items-center
        h-11 px-5
        rounded-xl
        bg-brasa text-tinta
        text-sm font-semibold
        transition-colors duration-200
        hover:bg-brasa-forte
    `,

    buttonLogin: `
        hidden md:inline-flex items-center
        h-11 px-5
        rounded-xl
        bg-transparent border border-borda-brasa
        text-sm font-semibold text-massa
        transition-colors duration-200
        hover:border-brasa
        cursor-pointer
    `,

    buttonLoginVisivel: `
        inline-flex items-center
        h-11 px-5
        rounded-xl
        bg-transparent border border-borda-brasa
        text-sm font-semibold text-massa
        transition-colors duration-200
        hover:border-brasa
        cursor-pointer
    `,

    buttonGroup: "flex items-center gap-3",

    NavbarLogo: `
        h-32 w-32 object-contain
    `,

    hamburger: `
        md:hidden
        flex flex-col justify-center items-center gap-1.5
        w-11 h-11 text-massa
        cursor-pointer
    `,

    hamburgerLine: `
        w-6 h-0.5
        bg-massa rounded-full
    `,

    mobileMenu: `
        md:hidden
        absolute top-20 left-0 w-full
        bg-forno-elevado
        border-b border-borda-brasa
        px-4 py-4
        flex flex-col
        shadow-flutuante
    `,

    mobileLink: `
        flex items-center min-h-12 w-full text-left
        text-massa text-lg font-semibold
        border-b border-borda-brasa/50
        hover:text-brasa-forte
        transition-colors duration-200
        cursor-pointer
    `,

    mobileLinkDestaque: `
        flex items-center justify-center min-h-12 w-full mt-3
        bg-brasa text-tinta rounded-xl text-base font-semibold
        hover:bg-brasa-forte
        cursor-pointer
    `,
}
