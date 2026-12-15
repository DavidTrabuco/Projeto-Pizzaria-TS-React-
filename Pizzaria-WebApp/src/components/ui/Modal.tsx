import type { ReactNode } from "react";
import { useDialog } from "../../hooks/useDialog";

interface ModalProps {
    onClose: () => void;
    titleId: string;
    overlayClass: string;
    panelClass: string;
    children: ReactNode;
}

/** Diálogo modal acessível: Esc fecha, foco preso, clique fora fecha. */
export default function Modal({ onClose, titleId, overlayClass, panelClass, children }: ModalProps) {
    const ref = useDialog<HTMLDivElement>(true, onClose);
    return (
        <div className={overlayClass} onClick={onClose}>
            <div className={panelClass} ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
}
