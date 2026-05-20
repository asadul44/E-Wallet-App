import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type EwalletScreenHeaderProps = {
  title: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  leftIcon?: 'chevron-left';
  rightIcon?: 'share-2' | 'chevron-down';
  variant?: 'light' | 'purple';
};

export function EwalletScreenHeader({
  title,
  onLeftPress,
  onRightPress,
  leftIcon = 'chevron-left',
  rightIcon,
  variant = 'light',
}: EwalletScreenHeaderProps) {
  const isPurple = variant === 'purple';

  return (
    <View style={styles.container}>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onLeftPress}
        style={[styles.iconButton, isPurple ? styles.iconButtonPurple : styles.iconButtonLight]}>
        <Feather color={isPurple ? '#FFFFFF' : '#0F0C38'} name={leftIcon} size={20} />
      </TouchableOpacity>

      <Text style={[styles.title, isPurple ? styles.titlePurple : styles.titleLight]}>{title}</Text>

      <TouchableOpacity
        accessibilityRole="button"
        disabled={!rightIcon}
        onPress={onRightPress}
        style={[styles.iconButton, isPurple ? styles.iconButtonPurple : styles.iconButtonLight]}>
        {rightIcon ? (
          <Feather color={isPurple ? '#FFFFFF' : '#0F0C38'} name={rightIcon} size={18} />
        ) : null}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconButton: {
    alignItems: 'center',
    borderRadius: 18,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  iconButtonLight: {
    borderColor: '#ECEBFF',
    borderWidth: 1,
  },
  iconButtonPurple: {
    borderColor: '#FFFFFF3D',
    borderWidth: 1,
  },
  title: {
    fontSize: 34 / 2,
    fontWeight: '700',
  },
  titleLight: {
    color: '#100E34',
  },
  titlePurple: {
    color: '#FFFFFF',
  },
});
