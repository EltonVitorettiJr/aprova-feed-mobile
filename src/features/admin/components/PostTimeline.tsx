import React from 'react';
import { Text, View } from 'react-native';

import type { TimelineStep } from '@/src/utils/buildPostTimeline';
import { cn } from '@/src/utils/cn';

type PostTimelineProps = {
  steps: TimelineStep[];
};

export const PostTimeline: React.FC<PostTimelineProps> = ({ steps }) => {
  return (
    <View className="mt-2">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;

        return (
          <View key={step.id} className="flex-row">
            <View className="mr-3 items-center">
              <View
                className={cn(
                  'h-3 w-3 rounded-full',
                  step.current
                    ? 'bg-admin-primary'
                    : step.completed
                      ? 'bg-admin-muted'
                      : 'bg-admin-border',
                )}
              />
              {!isLast ? <View className="mt-1 w-0.5 flex-1 bg-admin-border" /> : null}
            </View>

            <View className={cn('flex-1', !isLast && 'pb-6')}>
              <Text
                className={cn(
                  'text-base font-semibold',
                  step.current ? 'text-admin-primary' : 'text-admin-text',
                )}
              >
                {step.title}
              </Text>
              <Text className="mt-0.5 text-xs text-admin-muted">{step.dateLabel}</Text>
              {step.description ? (
                <Text className="mt-2 text-sm leading-5 text-admin-muted">{step.description}</Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
};
