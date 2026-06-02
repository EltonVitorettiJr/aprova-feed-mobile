import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/src/components/Button';
import { toast } from '@/src/components/toast';
import { FormTextField } from '@/src/features/admin/components/form/FormTextField';
import { UserInitialsAvatar } from '@/src/features/admin/components/UserInitialsAvatar';
import { ClientHeader } from '@/src/features/client/components/ClientHeader';
import { clientCopy } from '@/src/features/client/config/clientCopy';
import { useAuthUser } from '@/src/hooks/useAuthUser';
import { useSignOut } from '@/src/hooks/useSignOut';
import { useUpdateProfile } from '@/src/hooks/useUpdateProfile';
import { colors } from '@/src/styles/colors';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';

export const ClientProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { data: user, isLoading } = useAuthUser();
  const updateProfile = useUpdateProfile();
  const requestSignOut = useSignOut();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleSave = useCallback(async () => {
    if (!name.trim() || !email.trim()) {
      toast.warning(clientCopy.profile.validation);
      return;
    }

    try {
      await updateProfile.mutateAsync({
        name: name.trim(),
        email: email.trim().toLowerCase(),
      });
      toast.success(clientCopy.profile.saveSuccess);
    } catch (error) {
      toast.error(getApiErrorMessage(error, clientCopy.profile.saveError));
    }
  }, [email, name, updateProfile]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ActivityIndicator color={colors.textOnDark} size="large" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <ClientHeader showAvatar={false} />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1 px-5"
          contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center pt-6">
            {user?.name ? <UserInitialsAvatar name={user.name} size={80} /> : null}
            <Text className="mt-4 text-lg font-bold text-admin-text">{clientCopy.profile.title}</Text>
            <Text className="mt-1 text-center text-sm text-admin-muted">
              {clientCopy.profile.subtitle}
            </Text>
          </View>

          <View className="mt-8">
            <FormTextField
              label={clientCopy.profile.nameLabel}
              placeholder={clientCopy.profile.namePlaceholder}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
            <FormTextField
              label={clientCopy.profile.emailLabel}
              placeholder={clientCopy.profile.emailPlaceholder}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View className="mt-6">
            <Button
              label={clientCopy.profile.saveButton}
              onPress={handleSave}
              loading={updateProfile.isPending}
            />
          </View>

          <Pressable
            className="mt-8 self-center rounded-full border border-admin-border px-8 py-3"
            onPress={requestSignOut}
            accessibilityRole="button"
          >
            <Text className="text-base font-semibold text-admin-text">
              {clientCopy.profile.logoutButton}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};
