/**
 * Textos da tela de criação de post (admin).
 */
export const createPostCopy = {
  header: {
    formTitle: 'Formulário de postagem',
    previewTitle: 'Prévia do post',
    backAccessibility: 'Voltar',
    avatarAccessibility: 'Foto do perfil',
  },
  preview: {
    hint: 'Veja como o cliente verá o post. Você pode voltar para editar ou enviar para aprovação.',
    clientLabel: 'Será enviado para',
  },
  fields: {
    clientLabel: 'Cliente',
    clientPlaceholder: 'Selecione uma Cliente...',
    imageLabel: 'Imagem',
    imagePlaceholder: 'Selecione uma Imagem...',
    captionLabel: 'Legenda',
    captionPlaceholder: 'Escreva uma legenda...',
    dateLabel: 'Data de Publicação',
    datePlaceholder: 'Selecione uma data...',
  },
  actions: {
    preview: 'Ver prévia',
    edit: 'Editar formulário',
    submit: 'Salvar e Enviar',
  },
  picker: {
    clientTitle: 'Selecionar cliente',
    cancel: 'Cancelar',
  },
  feedback: {
    success: 'Post enviado para aprovação.',
    error: 'Não foi possível salvar o post. Tente novamente.',
    uploadError: 'Não foi possível enviar a imagem. Tente uma foto menor ou outra imagem.',
    validation: 'Preencha todos os campos obrigatórios.',
    loadClientsError:
      'Não foi possível carregar os clientes. Verifique o backend e sua autenticação.',
  },
} as const;
