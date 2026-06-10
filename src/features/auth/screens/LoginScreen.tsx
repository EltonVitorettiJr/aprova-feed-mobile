import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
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
import { registerClient, signIn, signInWithGoogle } from '@/src/services/authSessionService';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';
import { getHomeRouteForUser } from '@/src/utils/getHomeRouteForUser';
import { GoogleSignin, SignInParams, SignInResponse } from '@react-native-google-signin/google-signin';
import { Svg, Path } from 'react-native-svg';

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const LoginScreen: React.FC = () => {
  const queryClient = useQueryClient();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<AuthTab>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: "501391137027-on77crcs4rodsovh0rcb8g3e10jk2o5d.apps.googleusercontent.com"
    });
  }, [])
  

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

  const handleGoogleLogin = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      
      const userInfo = await GoogleSignin.signIn();
      
      const { data } = userInfo as SignInResponse;

      const userEmail = data?.user.email || '';
      const userName = data?.user.name || '';
      const userPhoto = data?.user.photo || '';

      setEmail(userEmail);
      setName(userName);
      setAvatarUrl(userPhoto);

      const session = await signInWithGoogle(
        userEmail, 
        userName, 
        userPhoto
      );

      queryClient.setQueryData(['auth', 'user'], session.user);
      router.replace(getHomeRouteForUser(session.user));
    } catch (error) {
      console.error('Erro no login com Google:', error);

      Alert.alert('Não foi possível completar o login com o Google.');
    }
  }
  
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

            <Button 
              label='Entrar com o Google' 
              onPress={handleGoogleLogin} 
              className='flex-row items-center justify-center mt-4'
            >
              <Svg width={20} height={20} style={{ marginRight: 12 }} aria-hidden={true} viewBox="0 0 24 24">
                <Path
                  d="M12.0003 4.75C13.7703 4.75 15.3553 5.36 16.6053 6.45L20.0303 3.02C17.9502 1.15 15.2353 0 12.0003 0C7.31031 0 3.25531 2.69 1.28931 6.61L5.27031 9.7C6.21531 6.86 8.87031 4.75 12.0003 4.75Z"
                  fill="#EA4335"
                />
                <Path
                  d="M23.49 12.27C23.49 11.48 23.42 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.33 17.25 18.1 16.07L19.93 21.19C22.19 19.09 23.49 15.94 23.49 12.27Z"
                  fill="#4285F4"
                />
                <Path
                  d="M5.27 14.3C5.02 13.57 4.89 12.8 4.89 12C4.89 11.2 5.03 10.43 5.27 9.7L1.29 6.61C0.471 8.24 0 10.06 0 12C0 13.94 0.471 15.76 1.29 17.39L5.27 14.3Z"
                  fill="#FBBC05"
                />
                <Path
                  d="M12.0004 24C15.2404 24 17.9654 22.94 19.9354 21.19L16.0704 18.1C15.0004 18.81 13.6204 19.25 12.0004 19.25C8.8704 19.25 6.2154 17.14 5.2704 14.3L1.2894 17.39C3.2554 21.31 7.3104 24 12.0004 24Z"
                  fill="#34A853"
                />
              </Svg>
            </Button>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
