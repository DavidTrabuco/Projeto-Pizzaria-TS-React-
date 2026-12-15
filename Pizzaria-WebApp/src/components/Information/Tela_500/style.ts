export const Tela500Styles = {

    grid: `
        flex flex-col items-center justify-center
        w-full min-h-svh px-6
        bg-forno
    `,

    card: `
        max-w-md
        text-center
        animate-fade-up
    `,

    title: "text-[clamp(2.5rem,7vw,4rem)] leading-tight text-massa mb-4",

    message: "text-lg text-massa-suave mb-8",

    button: `
        inline-flex items-center justify-center
        min-h-12 px-8
        bg-brasa text-tinta font-semibold rounded-xl
        transition-colors duration-200
        hover:bg-brasa-forte active:translate-y-px
    `,
}
