import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { Link, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function WelcomeScreen() {
  const router = useRouter();

  console.log('WelcomeScreen');

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView className="flex-`1">

        <View className="flex-1 px-6 pb-10 pt-12">
          <View className="flex-1 justify-center">
        
        <Text style={{ fontSize: 30, fontWeight: 'bold', color: 'white' }}>Welcome Brother</Text>
        
          </View>

          <View className="gap-4">
            <Pressable
              className="items-center rounded-full bg-blue-600 py-4 shadow-lg shadow-blue-500/40"
              onPress={() => router.push('/(auth)/signup')}
            >
              <Text className="text-base font-semibold text-white">Get Started</Text>
            </Pressable>
            <Link href="/(auth)/login" asChild>
              <Pressable className="items-center rounded-full border border-slate-200 bg-white py-4">
                <Text className="text-base font-semibold text-slate-700">
                  I already have an account
                </Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});