import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Text, View } from 'react-native';

import { UserInitialsAvatar } from '@/src/features/admin/components/UserInitialsAvatar';
import { clientCopy } from '@/src/features/client/config/clientCopy';
import { colors } from '@/src/styles/colors';
import { formatPostDateLong } from '@/src/utils/postPresentation';
import { resolveImageUrl } from '@/src/utils/resolveImageUrl';

type SocialPostPreviewProps = {
  authorName: string;
  caption: string;
  imageUrl: string;
  scheduledDate: string;
};

export const SocialPostPreview: React.FC<SocialPostPreviewProps> = ({
  authorName,
  caption,
  imageUrl,
  scheduledDate,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const resolvedImageUrl = resolveImageUrl(imageUrl) ?? imageUrl;
  const handle = authorName.trim().toLowerCase().replace(/\s+/g, '_') || 'perfil';

  return (
    <View className="overflow-hidden rounded-2xl border border-admin-border bg-white">
      <View className="flex-row items-center px-4 py-3">
        <UserInitialsAvatar name={authorName} size={36} />
        <View className="ml-3 flex-1">
          <Text className="text-sm font-semibold text-auth-primaryText">{authorName}</Text>
          <Text className="text-xs text-auth-secondary">@{handle}</Text>
        </View>
        <View className="rounded-full bg-auth-track px-2 py-1">
          <Text className="text-[10px] font-semibold uppercase tracking-wide text-auth-secondary">
            {clientCopy.postDetail.previewBadge}
          </Text>
        </View>
      </View>

      {imageFailed ? (
        <View
          className="w-full items-center justify-center bg-auth-track"
          style={{ aspectRatio: 1 }}
        >
          <Ionicons name="image-outline" size={48} color={colors.textMuted} />
          <Text className="mt-2 px-4 text-center text-sm text-auth-secondary">
            Não foi possível carregar a imagem
          </Text>
        </View>
      ) : (
        <Image
          source={{ uri: resolvedImageUrl }}
          style={{ width: '100%', aspectRatio: 1 }}
          resizeMode="cover"
          accessibilityLabel="Imagem do post"
          onError={() => setImageFailed(true)}
        />
      )}

      <View className="px-4 pb-4 pt-3">
        <Text className="text-sm leading-5 text-auth-primaryText">
          <Text className="font-semibold">{authorName} </Text>
          {caption}
        </Text>
        <Text className="mt-2 text-xs text-auth-muted">
          {clientCopy.postDetail.scheduledLabel}: {formatPostDateLong(scheduledDate)}
        </Text>
      </View>
    </View>
  );
};
