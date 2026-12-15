import { NavLink } from "react-router";
import { Tela500Styles } from "./style";

export default function Tela500() {
    return (
        <main className={Tela500Styles.grid}>
            <div className={Tela500Styles.card}>
                <h1 className={Tela500Styles.title}>Algo deu errado do nosso lado</h1>
                <p className={Tela500Styles.message}>
                    Não conseguimos concluir a operação agora. Tente de novo em alguns minutos.
                </p>
                <NavLink to="/" className={Tela500Styles.button}>Voltar para o início</NavLink>
            </div>
        </main>
    )
}
