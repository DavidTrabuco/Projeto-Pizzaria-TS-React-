import { NavLink } from "react-router";
import { Tela400Styles } from './style';

export default function Tela400() {
    return (
        <main className={Tela400Styles.grid}>
            <div className={Tela400Styles.card}>
                <h1 className={Tela400Styles.title}>Página não encontrada</h1>
                <p className={Tela400Styles.message}>
                    Esse endereço não existe ou mudou de lugar. Volte para o início e peça sua pizza.
                </p>
                <NavLink to="/" className={Tela400Styles.button}>Voltar para o início</NavLink>
            </div>
        </main>
    )
}
