import { Link, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const router = useRouter();

  console.log('WelcomeScreen');

  return (
    <>
      <SafeAreaView className="flex-1 bg-black/5">
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: 'white' }}>WelcomeScreen</Text>

        <View className="absolute -top-24 -right-10 h-64 w-64 rounded-full bg-blue-200/40" />
        <View className="absolute top-40 -left-20 h-56 w-56 rounded-full bg-amber-100/70" />
        <View className="absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-emerald-100/70" />

        <View className="flex-1 px-6 pb-10 pt-12">
          <View className="flex-1 justify-center">
            <View className="self-start rounded-3xl bg-white px-5 py-3 shadow-lg shadow-slate-200">
              <Text className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                NativeWin
              </Text>
            </View>

            <Text className="mt-6 text-4xl font-semibold text-slate-900">
              Build once, run everywhere
            </Text>
            <Text className="mt-4 text-base leading-6 text-slate-500">
              A clean workspace for your product, team, and customers. Ship faster with a
              focused start.
            </Text>

            <View className="mt-10 gap-4 rounded-3xl bg-white/80 p-5 shadow-xl shadow-slate-200">
              <Text className="text-sm font-semibold text-slate-800">What you can do</Text>
              <Text className="text-sm text-slate-500">Manage clients and projects in one place.</Text>
              <Text className="text-sm text-slate-500">Collaborate securely with real-time updates.</Text>
              <Text className="text-sm text-slate-500">Track progress across devices effortlessly.</Text>
            </View>
          </View>

          <View className="gap-4">
            <Pressable
              className="items-center rounded-full bg-blue-600 py-4 shadow-lg shadow-blue-500/40"
              onPress={() => router.push('/(auth)/login')}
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
    </>
  );
}
