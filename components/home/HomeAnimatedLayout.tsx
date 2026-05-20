import type { ReactNode } from "react";
import { useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type HomeAnimatedLayoutProps = {
  renderHeader: (scrollY: Animated.Value) => ReactNode;
  children: ReactNode;
  bottomNavigation?: ReactNode;
};

export function HomeAnimatedLayout({
  renderHeader,
  children,
  bottomNavigation,
}: HomeAnimatedLayoutProps) {
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.container}>
        {renderHeader(scrollY)}
        <Animated.ScrollView
          bounces
          contentContainerStyle={styles.contentContainer}
          decelerationRate="normal"
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false },
          )}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>{children}</View>
        </Animated.ScrollView>
        {bottomNavigation}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#1B14A8",
    flex: 1,
  },
  container: {
    backgroundColor: "#FFFFFF",
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 120,
  },
  content: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    gap: 24,
    marginTop: -16,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
});
