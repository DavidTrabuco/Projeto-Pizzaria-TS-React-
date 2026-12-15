export const DashboardStyle = {
    layout: "flex flex-col lg:flex-row min-h-screen",

    sidebar: "w-full lg:w-56 shrink-0 bg-forno-elevado border-b lg:border-b-0 lg:border-r border-borda-brasa flex flex-col",
    sidebarLogo: "px-5 py-5 border-b border-borda-brasa",
    sidebarLogoLabel: "text-sm text-brasa font-medium",
    sidebarLogoTitle: "text-massa font-medium text-base mt-1",
    sidebarNav: "flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible lg:mt-4 lg:flex-1 px-2 lg:px-0",
    sidebarNavItem: "flex items-center gap-3 min-h-11 px-4 lg:px-5 text-sm whitespace-nowrap text-massa-suave cursor-pointer border-b-2 lg:border-b-0 lg:border-l-2 border-transparent hover:bg-forno-alto hover:text-massa",
    sidebarNavItemActive: "flex items-center gap-3 min-h-11 px-4 lg:px-5 text-sm whitespace-nowrap text-brasa-forte font-semibold cursor-pointer border-b-2 lg:border-b-0 lg:border-l-2 border-brasa bg-forno-alto",
    sidebarBottom: "px-5 py-4 border-t border-borda-brasa",
    sidebarLogout: "min-h-11 py-2 bg-transparent border border-borda-brasa text-massa-suave text-sm font-medium rounded-lg transition-all duration-300 hover:border-tomate hover:text-tomate hover:bg-forno-alto active:translate-y-px cursor-pointer mx-3 my-3 lg:mx-4 lg:mb-4 lg:mt-0 lg:w-auto",

    main: "flex-1 min-w-0 bg-forno p-4 lg:p-6",
    mainHeader: "mb-6",
    mainTitle: "text-lg font-medium text-massa",
    mainSubtitle: "text-sm text-massa-suave mt-1",

    cardsGrid: "grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6",
    metricCard: "bg-forno-elevado rounded-lg p-4",
    metricLabel: "text-sm text-massa-suave mb-1",
    metricValue: "text-2xl font-medium text-massa",
    metricSub: "text-sm text-manjericao mt-1",

    sectionTitle: "text-sm font-medium text-massa mb-3",
    tableWrapper: "border border-borda-brasa rounded-xl overflow-x-auto",
    table: "w-full min-w-[34rem] text-sm",
    tableTh: "bg-forno-elevado px-3 py-2 text-left text-massa-suave font-medium border-b border-borda-brasa",
    tableTd: "px-3 py-2 text-massa-suave border-b border-borda-brasa",
    badgeGreen: "inline-block px-2 py-0.5 rounded-full text-sm font-medium bg-manjericao/15 text-manjericao",
    badgeAmber: "inline-block px-2 py-0.5 rounded-full text-sm font-medium bg-brasa/15 text-brasa-forte",
}
