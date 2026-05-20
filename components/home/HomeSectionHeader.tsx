import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

type HomeSectionHeaderProps = {
  title: string;
  actionLabel?: string;
  actionSlot?: ReactNode;
};

export function HomeSectionHeader({ title, actionLabel, actionSlot }: HomeSectionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {actionSlot ?? (actionLabel ? <Text style={styles.action}>{actionLabel}</Text> : null)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: '#111026',
    fontSize: 32 / 2,
    fontWeight: '700',
  },
  action: {
    color: '#5A2DFF',
    fontSize: 28 / 2,
    fontWeight: '600',
  },
});
