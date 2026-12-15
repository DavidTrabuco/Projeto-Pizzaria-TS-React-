export const FAQStyle = {

    fab: `
        fixed bottom-6 right-6 z-50
        w-14 h-14
        bg-brasa
        text-tinta text-2xl font-bold
        rounded-full
        flex items-center justify-center
        cursor-pointer
        transition-all duration-300

        active:translate-y-px
    `,

    painel: `
        fixed bottom-24 right-6 z-50
        w-[calc(100vw-3rem)] sm:w-80 max-h-[70vh]
        bg-forno-elevado border border-borda-brasa
        rounded-[20px]
        overflow-y-auto
        flex flex-col
    `,

    painelHeader: `
        px-5 py-4
        border-b border-borda-brasa
        flex justify-between items-center
    `,

    painelTitulo: `
        text-massa font-bold text-[15px]
    `,

    painelFechar: `
        text-massa-suave hover:text-massa text-lg
        cursor-pointer transition-colors duration-200
    `,

    item: `
        w-full text-left text-inherit bg-transparent
        border-b border-borda-brasa
        px-5 py-3
        cursor-pointer
        transition-colors duration-200
        hover:bg-forno-elevado
    `,

    pergunta: `
        text-massa text-sm font-semibold
        flex justify-between items-center gap-2
    `,

    seta: `
        text-brasa-forte text-sm transition-transform duration-200
    `,

    resposta: `
        text-massa-suave text-sm mt-2 leading-relaxed
    `,
};
