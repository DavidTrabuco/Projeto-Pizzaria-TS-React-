import { NavLink } from "react-router";
import { HomeStyles } from "./style";
import useHome from "../../../hooks/useHome";
import Banner from "../../Information/Banner/Banner";

export default function Home() {
    const { showBanner, closeBanner } = useHome();

    return (
        <section className={HomeStyles.section} >
            <div aria-hidden="true" className={HomeStyles.bgScale} style={HomeStyles.sectionBackground}></div>
            <div className={HomeStyles.content}>
                <h1 className={HomeStyles.title}>A pizza que chega quente na sua porta</h1>
                <p className={HomeStyles.lead}>
                    Massa de longa fermentação, forno aceso e entrega rápida. Escolha o sabor e peça em poucos toques.
                </p>

                <div className={HomeStyles.buttonGroup}>
                    <NavLink to="/order" className={HomeStyles.buttonOrder}>Pedir agora</NavLink>
                    <NavLink to="/menu" className={HomeStyles.buttonOpenMenu}>Ver cardápio</NavLink>
                </div>

                <p className={HomeStyles.meta}>Entrega em 40 a 60 minutos. Quer comer no salão? <NavLink to="/reservation" className="text-brasa-forte underline underline-offset-4">Reserve sua mesa</NavLink>.</p>
            </div>

            {showBanner && <Banner onClose={closeBanner} />}

        </section>
    );
}
