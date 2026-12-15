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
        backdrop-blur-sm bg-forno/70
    `,

    card: `
        relative z-10
        w-full max-w-lg max-h-[90vh] overflow-y-auto
        bg-forno-elevado shadow-flutuante
        border border-borda-brasa rounded-2xl
        p-8

        animate-fade-up delay-1
    `,

    closeBtn: `
        absolute top-2 right-2 w-11 h-11 flex items-center justify-center
        text-massa-suave hover:text-massa
        transition-colors duration-200 cursor-pointer
    `,

    cartBtnGrid: `
        flex items-center justify-center
        w-11 h-11
        bg-brasa text-tinta
        rounded-full


        transition-all duration-300
        cursor-pointer
    `,

    cartBadge: `
        absolute -top-1 -right-1
        flex items-center justify-center
        w-5 h-5
        bg-massa text-tinta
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

    totalValor: "text-brasa-forte text-2xl font-bold tabular m-0",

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

    menuGrid: "grid grid-cols-2 sm:grid-cols-3 gap-3 w-full mb-8",

    buttonGrid: "flex flex-row items-center gap-2 mb-4 w-full overflow-x-auto pb-2",

    buttonVoltarSmall: `
        inline-flex items-center gap-1.5 h-11 px-3
        bg-transparent border border-borda-brasa
        text-massa-suave text-sm font-semibold
        rounded-xl
        transition-all duration-300
        hover:border-brasa hover:text-massa
        cursor-pointer whitespace-nowrap
    `,

    menuCard: `
        flex flex-col
        cursor-pointer
        bg-forno-elevado border border-borda-brasa rounded-2xl overflow-hidden
        w-full
        transition-all duration-200
        hover:border-brasa
    `,

    menuCardBody: "p-[10px_12px] text-left",
    menuCardName: "text-massa text-sm font-semibold mb-1 line-clamp-2 break-words",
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

    itemVazio: "text-massa-suave text-sm",

    avisoLogin: `
        flex items-center gap-3
        bg-tomate/10 border border-tomate/40 rounded-xl
        px-4 py-3 mb-2
        text-tomate text-sm
    `,

    avisoLoginLink: "underline font-semibold hover:text-massa transition-colors",

    itemLinha: `
        flex justify-between items-center
        text-massa text-sm
        py-[6px] border-b border-borda-brasa
    `,

    itemPreco: "text-massa-suave font-semibold tabular",

    itemRemover: "bg-transparent border-none text-tomate cursor-pointer text-[16px]",

    itemActions: "flex items-center gap-[10px]",

    qtyControl: "flex items-center gap-1",

    qtyBtn: `
        w-11 h-11 flex items-center justify-center
        bg-forno-alto border border-borda-brasa rounded
        text-massa text-sm
        hover:bg-brasa/20 hover:border-brasa
        transition-colors duration-200 cursor-pointer
    `,

    qtyNum: "text-massa text-sm font-bold w-5 text-center",

    buttonVoltar: `
        flex items-center justify-center text-center
        mt-4 min-h-12 px-8
        bg-brasa
        text-tinta text-sm font-bold
        rounded-xl

        transition-all duration-300
        hover:bg-brasa-forte

        active:translate-y-px cursor-pointer
    `,
     buttonOutline: `
        shrink-0 whitespace-nowrap h-11 px-5
        bg-transparent border border-borda-brasa
        text-massa-suave text-sm font-bold
        rounded-xl
        transition-all duration-300
        hover:border-brasa hover:text-massa
        active:translate-y-px
        cursor-pointer
    `,
     buttonOutlineTodos: `
        shrink-0 whitespace-nowrap h-11 px-5
        bg-transparent border
        text-massa-suave text-sm font-bold
        rounded-xl
        transition-all duration-300
        hover:border-brasa hover:text-massa
        active:translate-y-px
        cursor-pointer
    `,

    buttonOutlineActive: `
        shrink-0 whitespace-nowrap h-11 px-5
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

    infoStatus: "text-brasa-forte font-semibold capitalize",

    buttonVoltar: `
        flex items-center justify-center text-center
        w-full mt-6 min-h-12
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
    separatorText: "text-massa-apagada text-sm whitespace-nowrap",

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
