import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/src/components/Button';
import { toast } from '@/src/components/toast';
import { authCopy, type AuthTab } from '@/src/features/auth/config/authCopy';
import { AuthHeader } from '@/src/features/auth/components/AuthHeader';
import { AuthTabSwitcher } from '@/src/features/auth/components/AuthTabSwitcher';
import { AuthTextField } from '@/src/features/auth/components/AuthTextField';
import { RememberForgotRow } from '@/src/features/auth/components/RememberForgotRow';
import { registerClient, signIn } from '@/src/services/authSessionService';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';
import { getHomeRouteForUser } from '@/src/utils/getHomeRouteForUser';

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const LoginScreen: React.FC = () => {
  const queryClient = useQueryClient();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<AuthTab>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePrimaryAction = useCallback(async () => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      toast.warning(authCopy.feedback.emailRequired);
      return;
    }

    if (password.length < 6) {
      toast.warning(authCopy.feedback.passwordRequired);
      return;
    }

    if (activeTab === 'register' && !trimmedName) {
      toast.warning(authCopy.feedback.nameRequired);
      return;
    }

    setIsSubmitting(true);
    try {
      if (activeTab === 'login') {
        const session = await signIn(trimmedEmail, password);
        queryClient.setQueryData(['auth', 'user'], session.user);
        router.replace(getHomeRouteForUser(session.user));
        return;
      }

      await registerClient({
        email: trimmedEmail,
        password,
        name: trimmedName,
      });

      const session = await signIn(trimmedEmail, password);
      queryClient.setQueryData(['auth', 'user'], session.user);
      router.replace(getHomeRouteForUser(session.user));
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          activeTab === 'login'
            ? 'Não foi possível autenticar. Verifique e-mail e senha.'
            : 'Não foi possível concluir o cadastro do cliente.',
        ),
        activeTab === 'login' ? 'Erro ao entrar' : 'Erro ao cadastrar',
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [activeTab, email, name, password, queryClient]);

  const primaryLabel =
    activeTab === 'login' ? authCopy.actions.login : authCopy.actions.register;

  const tabHint =
    activeTab === 'login' ? authCopy.feedback.loginHint : authCopy.feedback.registerHint;

  return (
    <View className="flex-1 bg-auth-header">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <AuthHeader />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View className="-mt-8 flex-1 rounded-t-auth bg-auth-card shadow-auth-card">
          <ScrollView
            contentContainerClassName="px-6 pt-7"
            contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <AuthTabSwitcher activeTab={activeTab} onTabChange={setActiveTab} />

            <Text className="mb-4 text-center text-sm text-auth-secondary">{tabHint}</Text>

            {activeTab === 'register' && (
              <AuthTextField
                label={authCopy.fields.nameLabel}
                placeholder={authCopy.fields.namePlaceholder}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                icon="person-outline"
              />
            )}

            <AuthTextField
              label={authCopy.fields.emailLabel}
              placeholder={authCopy.fields.emailPlaceholder}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              icon="mail-outline"
            />

            <AuthTextField
              label={authCopy.fields.passwordLabel}
              placeholder={authCopy.fields.passwordPlaceholder}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              onToggleSecure={() => setShowPassword((prev) => !prev)}
              icon="lock-closed-outline"
            />

            {activeTab === 'login' && (
              <RememberForgotRow
                rememberMe={rememberMe}
                onRememberMeChange={setRememberMe}
              />
            )}

            {activeTab === 'register' && <View className="h-7" />}

            <Button
              label={primaryLabel}
              onPress={handlePrimaryAction}
              loading={isSubmitting}
              disabled={isSubmitting}
            />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
