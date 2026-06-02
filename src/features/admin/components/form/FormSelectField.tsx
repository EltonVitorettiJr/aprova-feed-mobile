import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FormFieldShell } from '@/src/features/admin/components/form/FormFieldShell';
import { createPostCopy } from '@/src/features/admin/config/createPostCopy';
import type { ClientOption } from '@/src/features/admin/types/client';
import { colors } from '@/src/styles/colors';
import { cn } from '@/src/utils/cn';

type FormSelectFieldProps = {
  label: string;
  placeholder: string;
  value: ClientOption | null;
  options: ClientOption[];
  onChange: (client: ClientOption) => void;
};

export const FormSelectField: React.FC<FormSelectFieldProps> = ({
  label,
  placeholder,
  value,
  options,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();

  return (
    <FormFieldShell label={label}>
      <Pressable
        className="min-h-[52px] flex-row items-center justify-between rounded-xl border border-admin-border bg-admin-surface px-4 py-3"
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Text
          className={cn('flex-1 text-base', value ? 'text-admin-text' : 'text-admin-muted')}
        >
          {value?.name ?? placeholder}
        </Text>
        <Ionicons name="chevron-down" size={20} color={colors.textMuted} />
      </Pressable>

      <Modal visible={open} animationType="slide" transparent onRequestClose={() => setOpen(false)}>
        <Pressable className="flex-1 justify-end bg-black/40" onPress={() => setOpen(false)}>
          <Pressable
            className="max-h-[70%] rounded-t-3xl bg-admin-surface px-5 pt-4"
            style={{ paddingBottom: insets.bottom + 16 }}
            onPress={(event) => event.stopPropagation()}
          >
            <Text className="mb-4 text-lg font-bold text-admin-text">
              {createPostCopy.picker.clientTitle}
            </Text>
            <FlatList
              data={options}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <Pressable
                  className="border-b border-admin-border py-4"
                  onPress={() => {
                    onChange(item);
                    setOpen(false);
                  }}
                >
                  <Text className="text-base font-medium text-admin-text">{item.name}</Text>
                  <Text className="mt-1 text-sm text-admin-muted">{item.email}</Text>
                </Pressable>
              )}
            />
            <Pressable
              className="mt-2 items-center rounded-full border border-admin-border py-3"
              onPress={() => setOpen(false)}
            >
              <Text className="font-medium text-admin-muted">{createPostCopy.picker.cancel}</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </FormFieldShell>
  );
};
