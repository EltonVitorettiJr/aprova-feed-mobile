import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import React, { useCallback, useMemo, useState, useEffect } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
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
import type { ClientOption } from '@/src/features/admin/types/client';
import type { CreatePostDraft } from '@/src/features/admin/types/createPostDraft';
import { SocialPostPreview } from '@/src/features/client/components/SocialPostPreview';
import { StatusBar } from 'react-native';
import { colors } from '@/src/styles/colors';

type Step = 'form' | 'preview';

// O segredo está aqui: Nosso formulário recebe os dados e uma função de salvar!
interface PostFormProps {
  initialData?: any; // Usaremos 'any' por enquanto, depois você tipa com a sua interface de Post
  onSubmit: (draft: CreatePostDraft) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
}

function formatDisplayDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

export const PostForm: React.FC<PostFormProps> = ({ initialData, onSubmit, onCancel, isSubmitting }) => {
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<Step>('form');
  const [draft, setDraft] = useState<CreatePostDraft | null>(null);

  const { data: clients, isLoading: isLoadingClients, isError: isClientsError, error: clientsError, refetch: refetchClients } = useClients();

  // MÁGICA: Se houver initialData, nós preenchemos os estados!
  const isEditing = !!initialData;

  const [selectedClient, setSelectedClient] = useState<ClientOption | null>(null);
  const [imageUri, setImageUri] = useState<string | null>(initialData?.image_urls?.[0] ?? null);
  const [imageLabel, setImageLabel] = useState<string | undefined>(
    initialData?.image_urls?.length ? 'Imagem atual do post' : undefined,
  );
  const [caption, setCaption] = useState(initialData?.caption ?? '');
  const [scheduledDate, setScheduledDate] = useState<Date | null>(
    initialData?.scheduled_date ? new Date(initialData.scheduled_date) : null,
  );
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Efeito para associar o cliente inicial quando a lista de clientes carregar
  useEffect(() => {
    if (isEditing && clients && !selectedClient) {
      const client = clients.find(c => c.id === initialData.clientId);
      if (client) setSelectedClient(client);
    }
  }, [isEditing, clients, initialData, selectedClient]);

  const dateLabel = useMemo(
    () => (scheduledDate ? formatDisplayDate(scheduledDate) : undefined),
    [scheduledDate],
  );

  const handlePickImage = useCallback(async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      toast.warning('Autorize o acesso à galeria para selecionar uma imagem.', 'Permissão necessária');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8, allowsEditing: false });
    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setImageUri(asset.uri);
      setImageLabel(asset.fileName ?? 'Nova imagem selecionada');
    }
  }, []);

  const handleDateChange = useCallback((event: DateTimePickerEvent, selected?: Date) => {
    if (Platform.OS === 'android') setShowDatePicker(false);
    if (event.type === 'dismissed') return;
    if (selected) setScheduledDate(selected);
  }, []);

  const handleGoPreview = useCallback(() => {
    if (!selectedClient || !imageUri || !caption.trim() || !scheduledDate) {
      toast.warning(createPostCopy.feedback.validation);
      return;
    }
    setDraft({
      client: selectedClient,
      imageUri,
      caption: caption.trim(),
      scheduledDate: scheduledDate.toISOString(),
    });
    setStep('preview');
  }, [caption, imageUri, scheduledDate, selectedClient]);

  const handleBackToForm = useCallback(() => setStep('form'), []);

  const handleSubmitPress = useCallback(() => {
    if (draft) onSubmit(draft);
  }, [draft, onSubmit]);

  const handlePreviewBack = useCallback(() => {
    if (step === 'preview') {
      handleBackToForm();
      return;
    }
    onCancel();
  }, [handleBackToForm, onCancel, step]);

  if (isLoadingClients) return <ActivityIndicator color="#deff9a" size="large" />;

  if (isClientsError || !clients) {
    return (
      <AdminErrorState message={clientsError?.toString() || "Erro ao carregar"} onRetry={() => refetchClients()} />
    );
  }

  // --- TELA DE PREVIEW ---
  if (step === 'preview' && draft) {
    const bottomPadding = insets.bottom + 12;
    return (
      <View className="flex-1 bg-admin-background">
        <StatusBar  backgroundColor={colors.headerBackground} />
        <CreatePostHeader title={isEditing ? "Revisar Edição" : createPostCopy.header.previewTitle} onBackPress={handlePreviewBack} />
        <ScrollView className="flex-1 px-5 pt-4" contentContainerStyle={{ paddingBottom: bottomPadding + 140 }} showsVerticalScrollIndicator={false}>
          <Text className="mb-4 text-sm text-admin-muted">{createPostCopy.preview.hint}</Text>
          <SocialPostPreview authorName={draft.client.name} caption={draft.caption} imageUrl={draft.imageUri} scheduledDate={draft.scheduledDate} />
          <View className="mt-4 rounded-xl bg-admin-surface px-4 py-3">
            <Text className="text-xs font-semibold text-admin-muted">{createPostCopy.preview.clientLabel}</Text>
            <Text className="mt-1 text-base text-admin-text">{draft.client.name}</Text>
          </View>
        </ScrollView>
        <View className="absolute bottom-0 left-0 right-0 border-t border-admin-border bg-admin-background px-5 pt-3" style={{ paddingBottom: bottomPadding }}>
          <CreatePostSubmitButton label={isEditing ? "Salvar Alterações" : createPostCopy.actions.submit} variant="primary" showIcon onPress={handleSubmitPress} loading={isSubmitting} />
          <Pressable className="mt-3 min-h-[52px] items-center justify-center rounded-full border border-admin-border bg-admin-surface px-6 py-4" onPress={handleBackToForm} disabled={isSubmitting}>
            <Text className="font-semibold text-admin-text">{createPostCopy.actions.edit}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // --- TELA DE FORMULÁRIO ---
  return (
    <View className="flex-1 bg-admin-background">
      <StatusBar barStyle="light-content" backgroundColor={colors.headerBackground} />

      <CreatePostHeader title={isEditing ? "Editar Post" : createPostCopy.header.formTitle} onBackPress={onCancel} />

      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView className="flex-1 px-5 pt-6" contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <FormSelectField label={createPostCopy.fields.clientLabel} placeholder={createPostCopy.fields.clientPlaceholder} value={selectedClient} options={clients} onChange={setSelectedClient} />

          <FormPressableField label={createPostCopy.fields.imageLabel} placeholder={createPostCopy.fields.imagePlaceholder} value={imageLabel} onPress={handlePickImage} icon="image-outline" />

          {imageUri ? (
            <View className="mb-5 overflow-hidden rounded-xl border border-admin-border">
              <Image source={{ uri: imageUri }} style={{ width: '100%', height: 208 }} resizeMode="cover" />
            </View>
          ) : null}

          <FormTextAreaField label={createPostCopy.fields.captionLabel} placeholder={createPostCopy.fields.captionPlaceholder} value={caption} onChangeText={setCaption} />

          <FormPressableField label={createPostCopy.fields.dateLabel} placeholder={createPostCopy.fields.datePlaceholder} value={dateLabel} onPress={() => setShowDatePicker(true)} icon="calendar-outline" />

          {showDatePicker ? (
            <DateTimePicker value={scheduledDate ?? new Date()} mode="date" display={Platform.OS === 'ios' ? 'spinner' : 'default'} onChange={handleDateChange} minimumDate={new Date()} />
          ) : null}
        </ScrollView>

        <View className="px-5 pb-2" style={{ paddingBottom: insets.bottom + 12 }}>
          <CreatePostSubmitButton label={createPostCopy.actions.preview} variant="neutral" onPress={handleGoPreview} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};