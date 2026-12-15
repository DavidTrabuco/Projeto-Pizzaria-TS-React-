export const OrderStyle = {

    section: `
        relative min-h-screen overflow-hidden
        flex items-center justify-center
        bg-forno
        px-6 py-16
    `,

    backdrop: `
        fixed inset-0 z-50
        flex items-center justify-center
        px-6 py-10
        backdrop-blur-sm bg-black/50
    `,

    card: `
        relative z-10
        w-full max-w-lg max-h-[90vh] overflow-y-auto
        bg-forno-elevado
        border border-borda-brasa rounded-2xl
        p-8

        animate-fade-up delay-1
    `,

    closeBtn: `
        absolute top-4 right-4
        text-massa0 hover:text-massa text-lg
        transition-colors duration-200 cursor-pointer
    `,

    cartBtnGrid: `
        flex items-center justify-center
        w-10 h-10
        bg-brasa
        rounded-full


        transition-all duration-300
        cursor-pointer text-2xl
    `,

    cartBadge: `
        absolute -top-1 -right-1
        flex items-center justify-center
        w-5 h-5
        bg-white text-red-600
        text-sm font-extrabold
        rounded-full shadow-md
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

    subtitle: `
        text-massa font-display
        text-2xl font-extrabold
        text-center mb-2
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

    inputReadOnly: `
        w-full
        bg-forno-elevado border border-borda-brasa rounded-xl
        px-4 py-3
        text-brasa-forte text-sm font-semibold
        cursor-not-allowed opacity-70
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

    buttonCancelar: `
        w-full mt-2 py-3
        bg-transparent border border-borda-brasa
        text-massa-suave text-sm font-bold
        rounded-xl
        transition-all duration-300
        hover:border-brasa hover:text-massa
        active:translate-y-px
        cursor-pointer
    `,

    menuGrid: "flex flex-wrap justify-center gap-3 w-full mb-8",

    buttonGrid: "flex flex-row items-center gap-4 mb-4 w-full",

    buttonVoltarSmall: `
        py-1 px-3
        bg-transparent border border-borda-brasa
        text-massa-suave text-sm font-bold
        rounded-lg
        transition-all duration-300
        hover:border-brasa hover:text-massa
        cursor-pointer whitespace-nowrap
    `,

    menuCard: `
        flex flex-col
        cursor-pointer
        bg-forno-elevado border border-borda-brasa rounded-2xl overflow-hidden
        w-44
        transition-all duration-200
        hover:border-brasa
    `,

    menuCardBody: "p-[10px_12px] text-left",
    menuCardName: "text-massa text-sm font-semibold mb-1",
    menuCardPrice: "text-brasa-forte text-sm font-bold",

    pageWrapper: `
        flex flex-col items-center
        w-full max-w-[720px] mx-auto
        px-6 py-8
    `,

    sectionRow: `
        w-full
        flex justify-between items-center
        mt-6 mb-3
    `,

    sectionLabel: "text-massa-suave text-sm",

    cartBtnWrapper: "relative",

    erroSpan: "text-tomate text-sm",

    itemVazio: "text-massa0 text-sm italic",

    avisoLogin: `
        flex items-center gap-3
        bg-tomate/10 border border-tomate/40 rounded-xl
        px-4 py-3 mb-2
        text-tomate text-sm
    `,

    avisoLoginLink: "underline font-semibold hover:text-massa transition-colors",

    itemLinha: `
        flex justify-between items-center
        text-brasa-forte text-sm
        py-[6px] border-b border-borda-brasa
    `,

    itemPreco: "text-manjericao font-semibold",

    itemRemover: "bg-transparent border-none text-tomate cursor-pointer text-[16px]",

    itemActions: "flex items-center gap-[10px]",

    qtyControl: "flex items-center gap-1",

    qtyBtn: `
        w-6 h-6 flex items-center justify-center
        bg-forno-alto border border-borda-brasa rounded
        text-massa text-sm
        hover:bg-brasa/20 hover:border-brasa
        transition-colors duration-200 cursor-pointer
    `,

    qtyNum: "text-massa text-sm font-bold w-5 text-center",

    buttonVoltar: `
        mt-4 py-3 px-8
        bg-brasa
        text-tinta text-sm font-bold
        rounded-xl

        transition-all duration-300
        hover:bg-brasa-forte

        active:translate-y-px cursor-pointer
    `,
     buttonOutline: `
        w-full mt-2 py-2 px-5
        bg-transparent border border-borda-brasa
        text-massa-suave text-sm font-bold
        rounded-xl
        transition-all duration-300
        hover:border-brasa hover:text-massa
        active:translate-y-px
        cursor-pointer
    `,
     buttonOutlineTodos: `
        w-full mt-2 py-2 px-5
        bg-transparent border
        text-massa-suave text-sm font-bold
        rounded-xl
        transition-all duration-300
        hover:border-brasa hover:text-massa
        active:translate-y-px
        cursor-pointer
    `,

    buttonOutlineActive: `
        w-full mt-2 py-2 px-5
        bg-brasa
        border border-brasa
        text-tinta text-sm font-bold
        rounded-xl

        transition-all duration-300
        cursor-pointer
    `,
}

export const OrderConfirmationStyles = {

    header: "text-center mb-6",

    emoji: "text-[48px]",

    mensagem: "text-manjericao font-bold mt-2",

    lista: "flex flex-col gap-3",

    infoBox: "bg-forno-elevado rounded-xl px-4 py-3",

    infoLabel: "text-massa-suave text-sm",

    infoNumero: "text-brasa-forte font-bold text-[20px]",

    infoTexto: "text-massa font-semibold",

    infoItem: "text-brasa-forte text-sm",

    infoTotal: "text-massa font-semibold",

    infoStatus: "text-yellow-400 font-semibold capitalize",

    buttonVoltar: `
        w-full mt-6 py-3
        bg-brasa
        text-tinta text-sm font-bold
        rounded-xl

        transition-all duration-300
        hover:bg-brasa-forte

        active:translate-y-px cursor-pointer
    `,
}

export const PaymentStyles = {

    modal: `
        relative z-10
        w-full max-w-lg
        bg-forno-elevado
        border border-borda-brasa rounded-2xl
        p-8

    `,

    form: "flex flex-col gap-5",

    resumoBox: `
        w-full max-w-lg mb-4
        bg-forno-elevado border border-borda-brasa rounded-xl
        px-4 py-3
    `,

    resumoLabel: "text-massa-suave text-sm mb-1",
    resumoTotal: "text-brasa-forte font-bold text-[22px]",
    resumoItens: "text-brasa-forte text-sm mt-1",

    separator: "flex items-center gap-3 my-2",
    separatorLine: "flex-1 border-0 border-t border-borda-brasa",
    separatorText: "text-massa0 text-sm whitespace-nowrap",

    creditCardForm: "flex flex-col gap-4",

    inputContainer: "flex flex-col gap-1.5",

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

    splitRow: "flex gap-3",

    erroSpan: "text-tomate text-sm",

    checkoutButton: `
        w-full mt-2 py-3
        bg-brasa
        text-tinta text-sm font-bold
        rounded-xl

        transition-all duration-300
        hover:bg-brasa-forte

        active:translate-y-px cursor-pointer
        disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0
    `,

    cancelButton: `
        w-full mt-2 py-3
        bg-forno-elevado border border-borda-brasa
        text-massa-suave text-sm font-bold
        rounded-xl
        transition-all duration-300
        hover:bg-forno-alto hover:text-massa
        active:translate-y-px cursor-pointer
    `,
}
