/**
 * Textos da home admin.
 * Altere apenas este arquivo para mudar cópias sem tocar nos componentes.
 */
export const adminCopy = {
  brand: 'AprovaFeed',
  nav: {
    home: 'Home',
    profile: 'Perfil',
  },
  header: {
    profileAccessibility: 'Abrir perfil',
  },
  profile: {
    fallbackName: 'Administrador',
    logoutButton: 'Sair da conta',
    logoutTitle: 'Sair',
    logoutMessage: 'Deseja encerrar sua sessão?',
    logoutCancel: 'Cancelar',
    logoutConfirm: 'Sair',
  },
  summary: {
    pending: 'Posts Pendentes',
    adjustments: 'Ajustes',
    approved: 'Total Aprovados',
  },
  latestPosts: {
    title: 'Últimos Posts',
    viewAll: 'VER TUDO',
  },
  postLists: {
    pending: 'Posts pendentes',
    pendingEmpty: 'Nenhum post pendente no momento.',
    approved: 'Posts aprovados',
    approvedEmpty: 'Nenhum post aprovado ainda.',
    adjustments: 'Posts em ajuste',
    adjustmentsEmpty: 'Nenhum post aguardando ajuste.',
  },
  postDetail: {
    title: 'Progresso do post',
    timelineTitle: 'Linha do tempo',
    clientLabel: 'Cliente',
    notFound: 'Post não encontrado.',
  },
  fab: {
    accessibilityLabel: 'Criar novo post',
  },
  errors: {
    dashboard:
      'Não foi possível carregar o dashboard. Verifique se o backend está rodando e se você está autenticado como admin.',
  },
} as const;
