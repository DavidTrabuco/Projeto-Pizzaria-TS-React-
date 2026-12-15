import { NavLink, useNavigate } from "react-router";
import { MenuStyles } from './style';
import { Pratos } from '../../../share/data/pratos';
import { formatarPreco } from '../../../share/format';

export default function Menu() {
    const navigate = useNavigate();

    return (
        <section className={MenuStyles.section} style={MenuStyles.sectionBg}>

            <div className={MenuStyles.header}>
                <h1 className={MenuStyles.title}>Cardápio</h1>
                <p className={MenuStyles.description}>
                    Água, farinha e paixão: pizza artesanal feita com ingredientes frescos e selecionados, do forno direto para a sua mesa.
                </p>
                <NavLink to='/order' className={MenuStyles.buttonLogin}>Fazer pedido</NavLink>
            </div>

            <ul className={MenuStyles.grid}>
                {Pratos.map((prato) => (
                    <li key={prato.id} className={MenuStyles.card}>
                        <div className={MenuStyles.cardImageWrapper}>
                            <img src={prato.img} alt={prato.cardName} loading="lazy" width={600} height={450} className={MenuStyles.cardImage} />
                        </div>
                        <div className={MenuStyles.cardBody}>
                            <h2 className={MenuStyles.cardName}>{prato.cardName}</h2>
                            <p className={MenuStyles.cardMeta}>{prato.cardMeta}</p>
                            <div className={MenuStyles.pricing}>
                                <span className={MenuStyles.price}>{formatarPreco(prato.preco)}</span>
                                <span className={MenuStyles.oldPrice}><span className="sr-only">de </span>{prato.cardOldprice.replace('.', ',').replace('R$', 'R$ ')}</span>
                            </div>
                            <button className={MenuStyles.button} onClick={() => navigate('/order', { state: { prato } })}>
                                Adicionar ao pedido
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

        </section>
    )
}
