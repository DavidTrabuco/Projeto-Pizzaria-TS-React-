import { AboutUsStyles } from "./styles";
import PhotoPizza from "../../../share/Photo/PhotoPizza.jpg";
import PhotoCoffe from "../../../share/Photo/PhotoCoffe.jpg";
import PhotoMaking from "../../../share/Photo/PhotoMaking.jpg";

export default function AboutUs() {
    return (
        <section className={AboutUsStyles.section} style={AboutUsStyles.sectionBg}>

            <div className={AboutUsStyles.sectionHeader}>
                <h1 className={AboutUsStyles.sectionLabel}>Nossa história</h1>
            </div>

            <div className={AboutUsStyles.rowReverse}>
                <div className={AboutUsStyles.textBlock}>
                    <h2 className={AboutUsStyles.title}>
                        Venha conhecer a Pizza House
                    </h2>
                    <p className={AboutUsStyles.paragraph}>
                        Do molho de tomate artesanal aos queijos e embutidos nobres, cada item do nosso cardápio é escolhido a dedo.
                        Combinamos a tradição das receitas clássicas com a criatividade de sabores exclusivos que você só encontra aqui.
                    </p>
                </div>
                <div className={AboutUsStyles.imageBlock}>
                    <img loading="lazy" src={PhotoPizza} alt="Pizzas recém-saídas do forno a lenha" className={AboutUsStyles.image} />
                </div>
            </div>

            <div className={AboutUsStyles.row}>
                <div className={AboutUsStyles.imageBlock}>
                    <img loading="lazy" src={PhotoCoffe} alt="Café servido em xícaras de cobre" className={AboutUsStyles.image} />
                </div>
                <div className={AboutUsStyles.textBlock}>
                    <h2 className={AboutUsStyles.title}>A massa começa dois dias antes</h2>
                    <p className={AboutUsStyles.paragraph}>
                       Uma boa pizza começa pela base. Nossa massa passa por um processo de longa fermentação, o que garante uma textura
                       incrivelmente leve, bordas aeradas, crocantes por fora e macias por dentro.
                        Além de muito mais saborosa, ela é de fácil digestão para que você aproveite cada pedaço sem pressa.
                    </p>
                </div>
            </div>

            <div className={AboutUsStyles.rowReverse}>
                <div className={AboutUsStyles.textBlock}>
                    <h2 className={AboutUsStyles.title}>
                        Da nossa cozinha até a sua porta
                    </h2>
                    <p className={AboutUsStyles.paragraph}>
                       Bateu a vontade e não quer sair de casa? Deixe com a gente! Nossa equipe de entrega é treinada para que a sua pizza chegue rápida,
                        intacta e saindo fumaça. Utilizamos embalagens térmicas especiais que preservam a crocância da borda e mantêm o queijo perfeitamente derretido. Clique no botão abaixo e faça o seu pedido em poucos minutos!
                    </p>
                </div>
                <div className={AboutUsStyles.imageBlock}>
                    <img loading="lazy" src={PhotoMaking} alt="Pizzaiolo montando pizzas na bancada" className={AboutUsStyles.image} />
                </div>
            </div>

        </section>
    );
}
