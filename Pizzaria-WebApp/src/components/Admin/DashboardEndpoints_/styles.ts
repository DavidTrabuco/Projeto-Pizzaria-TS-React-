export const AdminDashboardStyles = {
    container: "w-full p-0 sm:p-2 space-y-6",

    header: "flex items-center justify-between mb-6",
    headerTitle: "text-base font-semibold text-massa",
    inviteTopBtn: "flex items-center gap-2 px-4 min-h-11 bg-forno-elevado border border-borda-brasa text-massa text-sm rounded-xl hover:border-brasa hover:text-brasa-forte transition-all cursor-pointer",

    usersList: "space-y-3",
    userCard: "flex items-center gap-4 bg-forno-elevado border border-borda-brasa rounded-xl p-4 hover:border-borda-brasa transition-all",

    avatar: "w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 select-none",
    avatarDefault: "bg-brasa/15 text-brasa-forte",

    userInfo: "flex-1 min-w-0",
    userName: "text-sm font-semibold text-massa truncate",
    userEmail: "text-sm text-massa-suave mt-0.5 truncate",

    userActions: "flex items-center gap-3 flex-shrink-0",

    editBtn: "px-4 py-1.5 bg-transparent border border-borda-brasa text-massa text-sm rounded-lg hover:border-brasa hover:bg-forno-alto transition-all cursor-pointer",

    inviteSection: "bg-forno-elevado border border-borda-brasa rounded-xl p-5",
    editSection: "bg-forno-elevado/60 border border-borda-brasa border-t-0 rounded-b-xl px-5 py-4",
    inviteTitle: "text-sm font-semibold text-massa mb-4",
    inviteForm: "flex gap-3 flex-wrap",
    inviteInput: "flex-1 min-w-48 bg-forno-alto border border-borda-brasa text-massa text-sm rounded-xl px-4 py-2.5 placeholder-massa-apagada focus:outline-none focus:border-brasa transition-all",
    inviteSelect: "bg-forno-alto border border-borda-brasa text-massa text-sm rounded-xl px-3 py-2.5 cursor-pointer focus:outline-none focus:border-brasa transition-all",
    inviteSubmitBtn: "px-4 py-2.5 bg-forno-alto border border-borda-brasa text-massa text-sm rounded-xl hover:border-brasa hover:text-brasa-forte transition-all whitespace-nowrap cursor-pointer",
    cancelBtn: "px-4 py-1.5 bg-transparent border border-tomate/40 text-tomate text-sm rounded-lg hover:border-tomate transition-all cursor-pointer",
}

export const CardapioDashboardStyles = {
    container: "w-full p-0 sm:p-2 space-y-6",
    header: "flex items-center justify-between mb-6",
    headerTitle: "text-base font-semibold text-massa",
    addBtn: "flex items-center gap-2 px-4 min-h-11 bg-forno-elevado border border-borda-brasa text-massa text-sm rounded-xl hover:border-brasa hover:text-brasa-forte transition-all cursor-pointer",

    grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
    card: "bg-forno-elevado border border-borda-brasa rounded-xl p-4 flex flex-col gap-3 hover:border-borda-brasa transition-all",
    cardName: "text-sm font-semibold text-massa",
    cardDesc: "text-sm text-massa-suave",
    cardPrice: "text-sm font-bold text-brasa-forte",
    cardActions: "flex gap-2 mt-auto",
    editBtn: "flex-1 py-1.5 bg-transparent border border-borda-brasa text-massa text-sm rounded-lg hover:border-brasa transition-all cursor-pointer",
    deleteBtn: "flex-1 py-1.5 bg-transparent border border-tomate/40 text-tomate text-sm rounded-lg hover:border-tomate transition-all cursor-pointer",
}

export const PedidosDashboardStyles = {
    container: "w-full p-0 sm:p-2 space-y-6",

    // cards de métricas
    cardsGrid: "grid grid-cols-2 lg:grid-cols-4 gap-3",
    metricCard: "bg-forno-elevado border border-borda-brasa rounded-xl p-4",
    metricCardHeader: "flex items-center gap-2 text-massa-suave text-sm mb-2",
    metricValue: "text-3xl font-bold text-massa",

    // barra de filtro
    filterBar: "flex items-center justify-between gap-3 flex-wrap",
    filterTitle: "text-base font-semibold text-massa",
    filterRight: "flex items-center gap-2",
    filterSelect: "bg-forno-elevado border border-borda-brasa text-massa text-sm rounded-xl px-3 min-h-11 cursor-pointer focus:outline-none focus:border-brasa transition-all",
    refreshBtn: "flex items-center gap-2 px-4 min-h-11 bg-forno-elevado border border-borda-brasa text-massa text-sm rounded-xl hover:border-brasa hover:text-brasa-forte transition-all cursor-pointer",

    // tabela
    tableWrapper: "border border-borda-brasa rounded-xl overflow-x-auto",
    table: "w-full min-w-[36rem] text-sm",
    tableTh: "bg-forno-elevado px-4 py-3 text-left text-massa-apagada text-sm font-semibold border-b border-borda-brasa",
    tableTd: "px-4 py-3 text-massa-suave text-sm border-b border-borda-brasa/50",
    tableRow: "hover:bg-forno-elevado/50 transition-all",
    emptyRow: "px-4 py-10 text-center text-massa-apagada text-sm",

    // badges de status
    badgePendente:      "inline-flex px-2.5 py-1 rounded-full text-sm font-semibold bg-brasa/15 text-brasa-forte border border-brasa/40",
    badgeConfirmado:    "inline-flex px-2.5 py-1 rounded-full text-sm font-semibold bg-massa/10 text-massa border border-massa/30",
    badgeEmPreparo:     "inline-flex px-2.5 py-1 rounded-full text-sm font-semibold bg-brasa-funda/30 text-brasa-forte border border-brasa-funda",
    badgeSaioEntrega:   "inline-flex px-2.5 py-1 rounded-full text-sm font-semibold bg-brasa/25 text-brasa-forte border border-brasa",
    badgeEntregue:      "inline-flex px-2.5 py-1 rounded-full text-sm font-semibold bg-manjericao/15 text-manjericao border border-manjericao/40",
}

export const ReservasStyles = {
    container: "w-full p-0 sm:p-2",

    // layout principal: calendário | lista
    layout: "grid grid-cols-1 lg:grid-cols-2 gap-6 items-start",

    // ── calendário ────────────────────────────────────────────────────────
    calendarSection: "bg-forno-elevado/40 rounded-2xl p-5",
    calendarHeader: "flex items-center justify-between mb-5",
    calendarTitle: "text-xl font-bold text-massa",
    calendarNav: "flex gap-2",
    calendarNavBtn: "w-11 h-11 flex items-center justify-center bg-forno-alto border border-borda-brasa rounded-xl text-massa text-lg hover:border-brasa transition-all cursor-pointer select-none",

    calendarGrid: "grid grid-cols-7 gap-1.5",
    calendarDayLabel: "text-sm text-massa-apagada font-medium text-center py-1",
    calendarDayEmpty: "aspect-square",
    calendarDay: "aspect-square rounded-xl flex flex-col items-start justify-start p-1.5 text-sm font-medium text-massa-suave bg-forno-alto/50 border border-borda-brasa cursor-default",
    calendarDayHighlighted: "aspect-square rounded-xl flex flex-col items-start justify-start p-1.5 text-sm font-semibold text-brasa bg-brasa/10 border border-brasa/40 cursor-pointer hover:border-brasa transition-all",
    calendarDayCount: "text-sm text-brasa-forte/80 font-normal leading-none mt-auto",

    // ── lista de reservas ────────────────────────────────────────────────
    listSection: "flex flex-col gap-4",
    listHeader: "flex items-center justify-between",
    listTitle: "text-base font-semibold text-massa",
    novaBtn: "flex items-center gap-1.5 px-4 min-h-11 bg-forno-elevado border border-borda-brasa text-massa text-sm rounded-xl hover:border-brasa hover:text-brasa-forte transition-all cursor-pointer",

    list: "space-y-3 max-h-[560px] overflow-y-auto pr-1",

    // card de reserva
    reservaCard: "bg-forno-elevado border border-borda-brasa rounded-xl p-4 space-y-3 hover:border-borda-brasa transition-all",
    reservaCardHeader: "flex items-start justify-between gap-3",
    reservaNome: "text-sm font-bold text-massa break-words min-w-0",
    reservaMeta: "text-sm text-massa-suave mt-0.5",
    reservaActions: "flex gap-2",

    // badges
    badgePendente:   "px-2.5 py-1 rounded-md text-sm font-semibold bg-brasa/15 text-brasa-forte border border-brasa/40 whitespace-nowrap",
    badgeConfirmada: "px-2.5 py-1 rounded-md text-sm font-semibold bg-manjericao/15 text-manjericao border border-manjericao/40 whitespace-nowrap",
    badgeCancelada:  "px-2.5 py-1 rounded-md text-sm font-semibold bg-tomate/15 text-tomate border border-tomate/40 whitespace-nowrap",

    // botões das reservas
    btnConfirmar: "flex-1 py-2 bg-transparent border border-manjericao/50 text-manjericao text-sm font-semibold rounded-xl hover:bg-manjericao/10 transition-all cursor-pointer",
    btnRecusar:   "flex-1 py-2 bg-transparent border border-tomate/50 text-tomate text-sm font-semibold rounded-xl hover:bg-tomate/10 transition-all cursor-pointer",
    btnDetalhes:  "flex-1 py-2 bg-transparent border border-borda-brasa text-massa text-sm font-semibold rounded-xl hover:border-brasa transition-all cursor-pointer",
    btnCancelar:  "flex-1 py-2 bg-transparent border border-tomate/50 text-tomate text-sm font-semibold rounded-xl hover:bg-tomate/10 transition-all cursor-pointer",

    // botões legados (mantidos para compatibilidade)
    cardInfo: "flex-1 min-w-0",
    cardName: "text-sm font-semibold text-massa",
    cardMeta: "text-sm text-massa-suave mt-0.5",
    cardActions: "flex items-center gap-2 flex-shrink-0",
    editBtn: "px-3 py-1.5 bg-transparent border border-borda-brasa text-massa text-sm rounded-lg hover:border-brasa transition-all cursor-pointer",
    cancelBtn: "px-3 py-1.5 bg-transparent border border-tomate/40 text-tomate text-sm rounded-lg hover:border-tomate transition-all cursor-pointer",

    // ── modal ─────────────────────────────────────────────────────────────
    modalOverlay: "fixed inset-0 bg-forno/80 backdrop-blur-sm flex items-center justify-center z-50 p-4",
    modal: "bg-forno-elevado border border-borda-brasa rounded-2xl p-6 w-full max-w-md space-y-4",
    modalTitle: "text-base font-semibold text-massa",
    modalGroup: "flex flex-col gap-1",
    modalLabel: "text-sm text-massa-suave",
    modalInput: "w-full bg-forno-alto border border-borda-brasa text-massa text-sm rounded-xl px-4 py-2.5 placeholder-massa-apagada focus:outline-none focus:border-brasa transition-all",
    modalError: "text-sm text-tomate",
    modalRow: "grid grid-cols-2 gap-3",
    modalActions: "flex gap-3 pt-2",
    modalBtnSubmit: "flex-1 py-2.5 bg-brasa text-tinta text-sm font-semibold rounded-xl hover:bg-brasa-forte transition-all cursor-pointer disabled:opacity-50",
    modalBtnCancel: "flex-1 py-2.5 bg-transparent border border-borda-brasa text-massa text-sm rounded-xl hover:border-brasa transition-all cursor-pointer",
}
