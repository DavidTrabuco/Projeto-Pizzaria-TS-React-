export const DashboardStyle = {
    layout: "flex min-h-screen",

    sidebar: "w-52 bg-forno-elevado border-r border-borda-brasa flex flex-col",
    sidebarLogo: "px-5 py-5 border-b border-borda-brasa",
    sidebarLogoLabel: "text-sm text-brasa font-medium",
    sidebarLogoTitle: "text-massa font-medium text-base mt-1",
    sidebarNav: "flex flex-col mt-4 flex-1",
    sidebarNavItem: "flex items-center gap-3 px-5 py-2 text-sm text-massa-suave cursor-pointer border-l-2 border-transparent hover:bg-forno-alto hover:text-massa",
    sidebarNavItemActive: "flex items-center gap-3 px-5 py-2 text-sm text-brasa font-medium cursor-pointer border-l-2 border-brasa bg-forno-alto",
    sidebarBottom: "px-5 py-4 border-t border-borda-brasa",
    sidebarLogout: "w-full py-3 bg-transparent border border-borda-brasa text-massa-suave text-sm font-medium rounded-lg transition-all duration-300 hover:border-tomate hover:text-tomate hover:bg-forno-alto active:translate-y-px cursor-pointer",

    main: "flex-1 bg-forno p-6",
    mainHeader: "mb-6",
    mainTitle: "text-lg font-medium text-massa",
    mainSubtitle: "text-sm text-massa-suave mt-1",

    cardsGrid: "grid grid-cols-3 gap-3 mb-6",
    metricCard: "bg-forno-elevado rounded-lg p-4",
    metricLabel: "text-sm text-massa-suave mb-1",
    metricValue: "text-2xl font-medium text-massa",
    metricSub: "text-sm text-manjericao mt-1",

    sectionTitle: "text-sm font-medium text-massa mb-3",
    tableWrapper: "border border-borda-brasa rounded-lg overflow-hidden",
    table: "w-full text-sm",
    tableTh: "bg-forno-elevado px-3 py-2 text-left text-massa-suave font-medium border-b border-borda-brasa",
    tableTd: "px-3 py-2 text-massa-suave border-b border-borda-brasa",
    badgeGreen: "inline-block px-2 py-0.5 rounded-full text-sm font-medium bg-green-900 text-manjericao",
    badgeAmber: "inline-block px-2 py-0.5 rounded-full text-sm font-medium bg-amber-900 text-amber-400",
}
