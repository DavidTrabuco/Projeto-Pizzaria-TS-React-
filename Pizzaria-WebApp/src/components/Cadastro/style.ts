export const CadastroStyle = {

    section: `
        relative min-h-screen overflow-hidden
        flex items-center justify-center
        bg-forno
        px-6 py-16
    `,

    card: `
        relative z-10
        w-full max-w-lg
        bg-forno-elevado
        border border-borda-brasa rounded-2xl
        p-8

        animate-fade-up delay-1
    `,

    label: `
        text-brasa-forte text-sm
        mb-2 text-center

        animate-fade-up delay-2
    `,

    title: `
        text-massa font-display
        text-4xl font-extrabold
        text-center mb-2

        animate-fade-up delay-3
    `,

    divider: `
        w-16 h-1
        bg-brasa mx-auto mb-4 rounded-full

        animate-fade-up delay-4
    `,

    subtitle: "text-massa-suave text-sm text-center mb-8 leading-relaxed",

    sucess: "text-manjericao text-sm text-center mb-4",

    mostrarSenhaBtn: `
        absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11
        flex items-center justify-center cursor-pointer
        text-massa-suave hover:text-brasa-forte
        transition-colors duration-200
    `,

    form: "flex flex-col gap-5",

    inputGroup: "flex flex-col gap-1.5",

    inputLabel: "text-massa-suave text-sm font-semibold",

    input: `
        w-full
        bg-forno-elevado border border-borda-brasa rounded-xl
        px-4 py-3
        text-massa text-sm placeholder:text-massa-apagada
        focus:outline-none focus:border-brasa
        focus:ring-2 focus:ring-brasa/30
        focus:bg-forno-alto
        transition-all duration-300
    `,

    button: `
        w-full mt-2 py-3
        bg-brasa
        text-tinta text-sm font-bold
        rounded-xl

        transition-all duration-300
        hover:bg-brasa-forte

        active:translate-y-px cursor-pointer
    `,

    buttonOutline: `
        w-full mt-2 py-3
        bg-transparent border border-borda-brasa
        text-massa-suave text-sm font-bold
        rounded-xl
        transition-all duration-300
        hover:border-brasa hover:text-massa
        active:translate-y-px
        cursor-pointer
    `,

    anchor: `
        block text-center mt-6
        text-brasa-forte text-sm
        underline underline-offset-4
        hover:text-brasa-forte
        transition-colors duration-200
        cursor-pointer
    `,

    erro: "text-tomate text-sm",
}
