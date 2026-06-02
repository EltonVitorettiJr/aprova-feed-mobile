# Diretrizes e Melhores Práticas — React Native

Este documento estabelece os padrões de arquitetura, código e boas práticas para o desenvolvimento de aplicações React Native na nossa equipe. O objetivo é garantir um código limpo, escalável, performático e de fácil manutenção.

---

## 1. Arquitetura e Estrutura de Pastas

Adotamos a estrutura baseada em **módulos/funcionalidades (Feature-Based)** combinada com componentes globais compartilhados. Isso evita que o projeto se torne confuso à medida que cresce.

```text
src/
├── assets/          # Imagens, fontes, ícones locais
├── components/      # Componentes globais e reutilizáveis (Button, Input, Card)
├── config/          # Configurações globais (API, Firebase, Constants)
├── features/        # Funcionalidades do app (Ex: Auth, Dashboard, Profile)
│   └── auth/
│       ├── components/  # Componentes exclusivos desta feature
│       ├── hooks/       # Hooks exclusivos desta feature
│       ├── screens/     # Telas da feature
│       └── authSlice.ts # Estado local/Redux da feature
├── hooks/           # Custom Hooks globais (useAuth, useDebounce)
├── navigation/      # Configuração de rotas (React Navigation / Expo Router)
├── services/        # Integrações externas (API Axios, AsyncStorage)
├── store/           # Configuração de estado global (Zustand, Redux Toolkit)
├── styles/          # Design Tokens (Cores, Espaçamentos, Temas)
├── utils/           # Funções utilitárias puras (formatters, validators)
└── App.tsx          # Ponto de entrada do app
```

> **Nota:** Projetos Expo Router podem usar a pasta `app/` para rotas. A estrutura acima define onde colocar lógica, features e componentes compartilhados (em `src/` ou na raiz, conforme evoluirmos o projeto).

---

## 2. Padrões de Código e TypeScript

### 2.1. Nomenclatura de Arquivos e Componentes

| Tipo | Convenção | Exemplo |
|------|-----------|---------|
| Componentes e telas | PascalCase | `ButtonSubmit.tsx`, `HomeScreen.tsx` |
| Hooks, funções e estilos | camelCase | `useAuth.ts`, `formatCurrency.ts`, `buttonStyles.ts` |
| Types / interfaces | PascalCase, sem prefixo `I` | `UserProps` (não `IUserProps`) |

### 2.2. Componentes Funcionais e Tipagem

- Sempre utilize **componentes funcionais** com arrow functions.
- Declare explicitamente os tipos das props.

```tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export const Button: React.FC<ButtonProps> = ({
  label,
  onPress,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: { /* ... */ },
  disabled: { opacity: 0.5 },
  text: { /* ... */ },
});
```

---

## 3. Estilização e Design System

- **NativeWind (Tailwind CSS):** use `className` nos componentes React Native. Utilitário `cn()` em `src/utils/cn.ts` para classes condicionais.
- **Tokens:** cores e tamanhos ficam em `tailwind.config.js` (prefixo `auth-*` na feature de login). Evite valores hardcoded nos componentes.
- **Exceções:** ícones (`@expo/vector-icons`) e `StatusBar` usam `src/styles/colors.ts`, pois não aceitam `className`.
- **Estilos dinâmicos:** combine `className` com `style` apenas quando necessário (ex.: `paddingTop` do safe area).

---

## 4. Performance e Otimização

Para manter o app rodando a 60 FPS / 120 FPS, siga estas regras:

### 4.1. Listas escaláveis (FlashList ou FlatList)

- Para listas longas ou infinitas, prefira **`@shopify/flash-list`** (alternativa mais rápida que a FlatList padrão).
- Sempre implemente **`keyExtractor`** com IDs únicos — nunca use o índice da lista.
- Extraia **`renderItem`** para fora do componente ou use **`useCallback`** para evitar recriação de funções.

### 4.2. Controle de re-renderizações

- **`useMemo`:** cálculos pesados e transformações de dados de APIs.
- **`useCallback`:** funções passadas como props para componentes filhos pesados.
- **Imagens:** use `expo-image` ou `react-native-fast-image` para cache eficiente.

---

## 5. Gerenciamento de Estado e Requisições HTTP

### 5.1. Estado global vs estado local

| Escopo | Quando usar | Exemplo |
|--------|-------------|---------|
| **Local** (`useState`) | Dados de uma tela ou componente | Modal aberto, texto de input |
| **Global** (Zustand / Redux Toolkit) | Dados compartilhados no app | Sessão do usuário, tema |

### 5.2. Requisições e cache (data fetching)

**Não utilize `useEffect` para buscar dados de APIs.** Use **TanStack Query (React Query)** — ele gerencia cache, re-tentativas, paginação e estado de carregamento.

```ts
// Exemplo com React Query
export const useFetchUserProfile = (userId: string) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => api.get(`/users/${userId}`).then((res) => res.data),
    staleTime: 1000 * 60 * 5, // cache por 5 minutos
  });
};
```

---

## 6. Segurança

- **Variáveis de ambiente:** nunca coloque chaves de API sensíveis no código. Use `react-native-dotenv` ou configurações em `eas.json` (Expo).
- **Armazenamento seguro:** tokens JWT e senhas devem ir em **`expo-secure-store`** ou **`react-native-keychain`**. Nunca use **AsyncStorage** para dados confidenciais.

---

## 7. Testes e Qualidade de Código

| Camada | Ferramenta |
|--------|------------|
| Análise estática | ESLint (Airbnb ou recomendada RN) + Prettier no pre-commit (Husky) |
| Unitários / componentes | Jest + `@testing-library/react-native` |
| Integração / E2E | Detox (Bare Workflow) ou **Maestro** (recomendado pela simplicidade) |

---

## 8. Deploy e CI/CD

- **Ambiente:** ecossistema **Expo (EAS)** para builds e submissões, inclusive com código nativo customizado (Config Plugins).
- **OTA (EAS Update):** correções críticas em JavaScript podem ser enviadas via EAS Update para evitar o tempo de aprovação nas lojas.

---

## Manutenção deste documento

1. **Mantenha-o vivo:** ao adotar nova biblioteca ou padrão (ex.: migrar para Expo Router), atualize este arquivo na mesma PR.
2. **GitHub:** configure um template de Pull Request que peça confirmação de aderência a estas diretrizes.

---

## Próximos passos

A primeira tela do app será documentada e implementada em seguida, alinhada a esta estrutura.
