import DateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { toast } from '@/src/components/toast';
import { AdminErrorState } from '@/src/features/admin/components/AdminErrorState';
import { CreatePostHeader } from '@/src/features/admin/components/CreatePostHeader';
import { CreatePostSubmitButton } from '@/src/features/admin/components/CreatePostSubmitButton';
import { FormPressableField } from '@/src/features/admin/components/form/FormPressableField';
import { FormSelectField } from '@/src/features/admin/components/form/FormSelectField';
import { FormTextAreaField } from '@/src/features/admin/components/form/FormTextAreaField';
import { createPostCopy } from '@/src/features/admin/config/createPostCopy';
import { useClients } from '@/src/features/admin/hooks/useClients';
import { useCreatePost } from '@/src/features/admin/hooks/useCreatePost';
import type { ClientOption } from '@/src/features/admin/types/client';
import type { CreatePostDraft } from '@/src/features/admin/types/createPostDraft';
import { SocialPostPreview } from '@/src/features/client/components/SocialPostPreview';
import { colors } from '@/src/styles/colors';
import { uploadImageFromUri } from '@/src/services/uploadService';
import { getApiErrorMessage } from '@/src/utils/getApiErrorMessage';

type Step = 'form' | 'preview';

function formatDisplayDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

export const AdminCreatePostFlowScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<Step>('form');
  const [draft, setDraft] = useState<CreatePostDraft | null>(null);

  const {
    data: clients,
    isLoading: isLoadingClients,
    isError: isClientsError,
    error: clientsError,
    refetch: refetchClients,
  } = useClients();
  const createPostMutation = useCreatePost();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [selectedClient, setSelectedClient] = useState<ClientOption | null>(draft?.client ?? null);
  const [imageUri, setImageUri] = useState<string | null>(draft?.imageUri ?? null);
  const [imageLabel, setImageLabel] = useState<string | undefined>(
    draft?.imageUri ? 'Imagem selecionada' : undefined,
  );
  const [caption, setCaption] = useState(draft?.caption ?? '');
  const [scheduledDate, setScheduledDate] = useState<Date | null>(
    draft?.scheduledDate ? new Date(draft.scheduledDate) : null,
  );
  const [showDatePicker, setShowDatePicker] = useState(false);

  const dateLabel = useMemo(
    () => (scheduledDate ? formatDisplayDate(scheduledDate) : undefined),
    [scheduledDate],
  );

  const handleExit = useCallback(() => {
    router.back();
  }, []);

  const handlePickImage = useCallback(async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      toast.warning(
        'Autorize o acesso à galeria para selecionar uma imagem.',
        'Permissão necessária',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: false,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setImageUri(asset.uri);
      setImageLabel(asset.fileName ?? 'Imagem selecionada');
    }
  }, []);

  const handleDateChange = useCallback(
    (event: DateTimePickerEvent, selected?: Date) => {
      if (Platform.OS === 'android') {
        setShowDatePicker(false);
      }
      if (event.type === 'dismissed') {
        return;
      }
      if (selected) {
        setScheduledDate(selected);
      }
    },
    [],
  );

  const handleGoPreview = useCallback(() => {
    if (!selectedClient || !imageUri || !caption.trim() || !scheduledDate) {
      toast.warning(createPostCopy.feedback.validation);
      return;
    }

    const nextDraft: CreatePostDraft = {
      client: selectedClient,
      imageUri,
      caption: caption.trim(),
      scheduledDate: scheduledDate.toISOString(),
    };

    setDraft(nextDraft);
    setStep('preview');
  }, [caption, imageUri, scheduledDate, selectedClient]);

  const handleBackToForm = useCallback(() => {
    setStep('form');
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!draft || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const uploadedUrl = await uploadImageFromUri(draft.imageUri);

      await createPostMutation.mutateAsync({
        clientId: draft.client.id,
        image_urls: [uploadedUrl],
        caption: draft.caption,
        scheduled_date: draft.scheduledDate,
      });

      setDraft(null);
      toast.success(createPostCopy.feedback.success);
      router.back();
    } catch (error) {
      toast.error(getApiErrorMessage(error, createPostCopy.feedback.error));
    } finally {
      setIsSubmitting(false);
    }
  }, [createPostMutation, draft, isSubmitting]);

  const handlePreviewBack = useCallback(() => {
    if (step === 'preview') {
      handleBackToForm();
      return;
    }
    handleExit();
  }, [handleBackToForm, handleExit, step]);

  if (isLoadingClients) {
    return (
      <View className="flex-1 items-center justify-center bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <ActivityIndicator color={colors.textOnDark} size="large" />
      </View>
    );
  }

  if (isClientsError || !clients) {
    return (
      <View className="flex-1 bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <CreatePostHeader title={createPostCopy.header.formTitle} onBackPress={handleExit} />
        <AdminErrorState
          message={getApiErrorMessage(clientsError, createPostCopy.feedback.loadClientsError)}
          onRetry={() => refetchClients()}
        />
      </View>
    );
  }

  if (step === 'preview' && draft) {
    const bottomPadding = insets.bottom + 12;

    return (
      <View className="flex-1 bg-admin-background">
        <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
        <CreatePostHeader
          title={createPostCopy.header.previewTitle}
          onBackPress={handlePreviewBack}
        />

        <ScrollView
          className="flex-1 px-5 pt-4"
          contentContainerStyle={{ paddingBottom: bottomPadding + 140 }}
          showsVerticalScrollIndicator={false}
        >
          <Text className="mb-4 text-sm text-admin-muted">{createPostCopy.preview.hint}</Text>

          <SocialPostPreview
            authorName={draft.client.name}
            caption={draft.caption}
            imageUrl={draft.imageUri}
            scheduledDate={draft.scheduledDate}
          />

          <View className="mt-4 rounded-xl bg-admin-surface px-4 py-3">
            <Text className="text-xs font-semibold text-admin-muted">
              {createPostCopy.preview.clientLabel}
            </Text>
            <Text className="mt-1 text-base text-admin-text">{draft.client.name}</Text>
            <Text className="mt-0.5 text-sm text-admin-muted">{draft.client.email}</Text>
          </View>
        </ScrollView>

        <View
          className="absolute bottom-0 left-0 right-0 border-t border-admin-border bg-admin-background px-5 pt-3"
          style={{ paddingBottom: bottomPadding }}
        >
          <CreatePostSubmitButton
            label={createPostCopy.actions.submit}
            variant="primary"
            showIcon
            onPress={handleSubmit}
            loading={isSubmitting}
          />
          <Pressable
            className="mt-3 min-h-[52px] items-center justify-center rounded-full border border-admin-border bg-admin-surface px-6 py-4"
            onPress={handleBackToForm}
            disabled={isSubmitting}
            accessibilityRole="button"
            accessibilityLabel={createPostCopy.actions.edit}
          >
            <Text className="font-semibold text-admin-text">{createPostCopy.actions.edit}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />
      <CreatePostHeader title={createPostCopy.header.formTitle} onBackPress={handleExit} />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          className="flex-1 px-5 pt-6"
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <FormSelectField
            label={createPostCopy.fields.clientLabel}
            placeholder={createPostCopy.fields.clientPlaceholder}
            value={selectedClient}
            options={clients}
            onChange={setSelectedClient}
          />

          <FormPressableField
            label={createPostCopy.fields.imageLabel}
            placeholder={createPostCopy.fields.imagePlaceholder}
            value={imageLabel}
            onPress={handlePickImage}
            icon="image-outline"
          />

          {imageUri ? (
            <View className="mb-5 overflow-hidden rounded-xl border border-admin-border">
              <Image
                source={{ uri: imageUri }}
                style={{ width: '100%', height: 208 }}
                resizeMode="cover"
                accessibilityLabel="Prévia da imagem selecionada"
              />
            </View>
          ) : null}

          <FormTextAreaField
            label={createPostCopy.fields.captionLabel}
            placeholder={createPostCopy.fields.captionPlaceholder}
            value={caption}
            onChangeText={setCaption}
          />

          <FormPressableField
            label={createPostCopy.fields.dateLabel}
            placeholder={createPostCopy.fields.datePlaceholder}
            value={dateLabel}
            onPress={() => setShowDatePicker(true)}
            icon="calendar-outline"
          />

          {showDatePicker ? (
            <DateTimePicker
              value={scheduledDate ?? new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          ) : null}
        </ScrollView>

        <View className="px-5 pb-2" style={{ paddingBottom: insets.bottom + 12 }}>
          <CreatePostSubmitButton
            label={createPostCopy.actions.preview}
            variant="neutral"
            onPress={handleGoPreview}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
