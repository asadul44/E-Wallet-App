import { Feather } from "@expo/vector-icons";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type HomeBalanceHeaderProps = {
  userInitials?: string;
  userName?: string;
  availableLabel?: string;
  amount?: string;
  onNotificationPress?: () => void;
  scrollY?: Animated.Value;
};

const COLLAPSE_DISTANCE = 70;

export function HomeBalanceHeader({
  userInitials = "AD",
  userName = "Hi, Adnan",
  availableLabel = "Available Balance",
  amount = "$450.54",
  onNotificationPress,
  scrollY,
}: HomeBalanceHeaderProps) {
  const animatedScroll = scrollY ?? new Animated.Value(0);

  const expandedOpacity = animatedScroll.interpolate({
    inputRange: [0, COLLAPSE_DISTANCE],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const expandedHeight = animatedScroll.interpolate({
    inputRange: [0, COLLAPSE_DISTANCE],
    outputRange: [62, 0],
    extrapolate: "clamp",
  });

  const expandedTranslate = animatedScroll.interpolate({
    inputRange: [0, COLLAPSE_DISTANCE],
    outputRange: [0, -20],
    extrapolate: "clamp",
  });

  const inlineOpacity = animatedScroll.interpolate({
    inputRange: [0, COLLAPSE_DISTANCE * 0.55, COLLAPSE_DISTANCE],
    outputRange: [0, 0, 1],
    extrapolate: "clamp",
  });

  const userNameOpacity = animatedScroll.interpolate({
    inputRange: [0, COLLAPSE_DISTANCE * 0.4],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  return (
    <View style={styles.container}>
      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />
      <View style={styles.glowThree} />

      <View style={styles.topRow}>
        <View style={styles.identityRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarLabel}>{userInitials}</Text>
          </View>
          <Animated.Text
            numberOfLines={1}
            style={[styles.identityGreeting, { opacity: userNameOpacity }]}
          >
            {userName}
          </Animated.Text>
        </View>

        <Animated.View
          pointerEvents="none"
          style={[styles.inlineBalanceWrap, { opacity: inlineOpacity }]}
        >
          <Text numberOfLines={1} style={styles.inlineBalanceText}>
            {amount}
          </Text>
        </Animated.View>

        <TouchableOpacity
          accessibilityRole="button"
          onPress={onNotificationPress}
          style={styles.notificationButton}
        >
          <View style={styles.notificationDot} />
          <Feather color="#FFFFFF" name="bell" size={18} />
        </TouchableOpacity>
      </View>

      <Animated.View
        style={[
          styles.balanceBlock,
          {
            opacity: expandedOpacity,
            height: expandedHeight,
            transform: [{ translateY: expandedTranslate }],
          },
        ]}
      >
        <Text style={styles.availableLabel}>{availableLabel}</Text>
        <Text style={styles.amount}>{amount}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1B14A8",
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: "hidden",
    paddingBottom: 18,
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  glowOne: {
    backgroundColor: "#5B49FF",
    borderRadius: 120,
    height: 240,
    opacity: 0.55,
    position: "absolute",
    right: -70,
    top: -90,
    width: 240,
  },
  glowTwo: {
    backgroundColor: "#00C6FF",
    borderRadius: 90,
    height: 180,
    left: -60,
    opacity: 0.22,
    position: "absolute",
    top: 30,
    width: 180,
  },
  glowThree: {
    backgroundColor: "#7A5BFF",
    borderRadius: 80,
    bottom: -50,
    height: 160,
    opacity: 0.35,
    position: "absolute",
    right: 60,
    width: 160,
  },
  topRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  identityRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  avatar: {
    alignItems: "center",
    backgroundColor: "#FFFFFF22",
    borderColor: "#FFFFFF55",
    borderRadius: 22,
    borderWidth: 1,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  avatarLabel: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  identityGreeting: {
    color: "#FFFFFFE6",
    fontSize: 14,
    fontWeight: "600",
  },
  inlineBalanceWrap: {
    alignItems: "center",
    bottom: 0,
    justifyContent: "center",
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
  },
  inlineBalanceText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  notificationButton: {
    alignItems: "center",
    borderColor: "#FFFFFF40",
    borderRadius: 18,
    borderWidth: 1,
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  notificationDot: {
    backgroundColor: "#FF5C5C",
    borderColor: "#1B14A8",
    borderRadius: 5,
    borderWidth: 1.5,
    height: 10,
    position: "absolute",
    right: 8,
    top: 7,
    width: 10,
    zIndex: 1,
  },
  balanceBlock: {
    alignItems: "center",
    marginTop: 12,
    overflow: "hidden",
  },
  availableLabel: {
    color: "#FFFFFFCC",
    fontSize: 13,
    fontWeight: "500",
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  amount: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
});
