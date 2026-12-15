import { BannerStyles } from "./style";
import { IconAviso } from "../../ui/Icons";

interface BannerProps {
    onClose: () => void;
}

export default function Banner({ onClose }: BannerProps) {
    return (
        <div className={BannerStyles.container} role="region" aria-label="Aviso de portfólio">
            <IconAviso className={BannerStyles.icon} width={24} height={24} />

            <div className={BannerStyles.textWrapper}>
                <p className={BannerStyles.title}>Projeto de portfólio</p>
                <p className={BannerStyles.message}>
                    Não insira dados pessoais reais. As informações ficam em um banco de dados e podem ser apagadas a qualquer momento.
                </p>
            </div>

            <button className={BannerStyles.closeButton} onClick={onClose}>
                Entendi
            </button>
        </div>
    );
}
