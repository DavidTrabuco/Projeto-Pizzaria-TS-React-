import { useState } from "react";
import { FAQStyle as S } from "./style";
import { IconAjuda, IconFechar, IconSeta } from "../../ui/Icons";
import { useDialog } from "../../../hooks/useDialog";
import { FAQ } from "../../../share/data/PerguntasFAQ";

export default function FAQFlutuante() {
    const [aberto, setAberto] = useState(false);
    const [itemAberto, setItemAberto] = useState<number | null>(null);

    const painelRef = useDialog<HTMLDivElement>(aberto, () => setAberto(false));

    const toggleItem = (index: number) => {
        setItemAberto(itemAberto === index ? null : index);
    };

    return (
        <>
            {aberto && (
                <div className={S.painel} ref={painelRef} role="dialog" aria-modal="false" aria-label="Perguntas frequentes">
                    <div className={S.painelHeader}>
                        <span className={S.painelTitulo}>Perguntas Frequentes</span>
                        <button className={S.painelFechar} onClick={() => setAberto(false)} aria-label="Fechar perguntas frequentes"><IconFechar /></button>
                    </div>

                    {FAQ.map((item, index) => (
                        <button key={item.Pergunta} className={S.item} onClick={() => toggleItem(index)} aria-expanded={itemAberto === index}>
                            <p className={S.pergunta}>
                                {item.Pergunta}
                                <span className={S.seta} style={{ transform: itemAberto === index ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                    <IconSeta width={16} height={16} />
                                </span>
                            </p>
                            {itemAberto === index && (
                                <p className={S.resposta}>{item.Resposta}</p>
                            )}
                        </button>
                    ))}
                </div>
            )}

            <button className={S.fab} onClick={() => setAberto(!aberto)} aria-label={aberto ? "Fechar perguntas frequentes" : "Abrir perguntas frequentes"} aria-expanded={aberto}>
                {aberto ? <IconFechar width={24} height={24} /> : <IconAjuda width={26} height={26} />}
            </button>
        </>
    );
}
