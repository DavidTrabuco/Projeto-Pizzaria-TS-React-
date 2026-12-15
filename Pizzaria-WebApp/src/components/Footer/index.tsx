import { NavLink } from "react-router";
import { FooterStyle } from "./style";

const Horarios = () => (
    <div>
        <p className={FooterStyle.hourBrand}>Pizza House</p>
        <p className={FooterStyle.hourSub}>Pizzaria artesanal e delivery</p>
        <p className={FooterStyle.hourSchedule}>Terça a domingo<br />18h às 23h<br />Fechado às segundas</p>
    </div>
)

const Navegue = () => (
    <nav aria-label="Rodapé: navegação">
        <h2 className={FooterStyle.colTitle}>Navegue</h2>
        <ul className={FooterStyle.colList}>
            <li><NavLink to="/about" className={FooterStyle.colLink}>Sobre nós</NavLink></li>
            <li><NavLink to="/reservation" className={FooterStyle.colLink}>Reservar mesa</NavLink></li>
            <li><NavLink to="/newsletter" className={FooterStyle.colLink}>Novidades</NavLink></li>
            <li><NavLink to="/contact" className={FooterStyle.colLink}>Contato</NavLink></li>
        </ul>
    </nav>
)

const Cardapio = () => (
    <nav aria-label="Rodapé: cardápio">
        <h2 className={FooterStyle.colTitle}>Cardápio</h2>
        <ul className={FooterStyle.colList}>
            <li><NavLink to="/menu" className={FooterStyle.colLink}>Pizzas</NavLink></li>
            <li><NavLink to="/menu" className={FooterStyle.colLink}>Sobremesas</NavLink></li>
            <li><NavLink to="/menu" className={FooterStyle.colLink}>Bebidas</NavLink></li>
            <li><NavLink to="/order" className={FooterStyle.colLink}>Fazer pedido</NavLink></li>
        </ul>
    </nav>
)

const Newsletter = () => (
    <div>
        <h2 className={FooterStyle.colTitle}>Receba as novidades</h2>
        <p className={FooterStyle.newsletterText}>Sabores novos e promoções, sem spam.</p>
        <label htmlFor="rodape-email" className="sr-only">E-mail</label>
        <input id="rodape-email" className={FooterStyle.newsletterInput} type="email" placeholder="seu@email.com" autoComplete="email" />
        <button type="button" className={FooterStyle.newsletterBtn}>Quero receber</button>
    </div>
)

export default function Index() {
    return (
        <footer className={FooterStyle.footer}>
            <div className={FooterStyle.grid}>
                <Horarios />
                <Navegue />
                <Cardapio />
                <Newsletter />
            </div>
            <p className={FooterStyle.copyright}>© 2026 Pizza House. Projeto de portfólio.</p>
        </footer>
    )
}
