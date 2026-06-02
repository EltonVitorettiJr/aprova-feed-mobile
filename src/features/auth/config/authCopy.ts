/**
 * Textos da tela de autenticação.
 * Altere apenas este arquivo para mudar cópias sem tocar nos componentes.
 */
export const authCopy = {
  header: {
    title: 'AprovaFeed',
    subtitle: 'Controle de posts de marketing com aprovação rápida e organizada.',
  },
  tabs: {
    login: 'Entrar',
    register: 'Cadastrar',
  },
  fields: {
    emailLabel: 'E-mail',
    emailPlaceholder: 'seu@email.com',
    passwordLabel: 'Senha',
    passwordPlaceholder: '••••••••',
    nameLabel: 'Nome',
    namePlaceholder: 'Nome da empresa ou cliente',
  },
  options: {
    rememberMe: 'Lembrar de mim',
    forgotPassword: 'Esqueceu a senha?',
  },
  actions: {
    login: 'Entrar',
    register: 'Cadastrar',
  },
  feedback: {
    emailRequired: 'Informe um e-mail válido.',
    passwordRequired: 'Informe uma senha com no mínimo 6 caracteres.',
    nameRequired: 'Informe o nome do cliente.',
    registerSuccessTitle: 'Cadastro realizado',
    registerSuccessMessage: 'Sua conta de cliente foi criada com sucesso.',
    loginHint: 'Entre com sua conta de administrador ou cliente.',
    registerHint: 'Cadastro disponível para clientes.',
  },
} as const;

export type AuthTab = 'login' | 'register';
