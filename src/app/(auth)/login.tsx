import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/auth-context';

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="absolute -top-20 right-0 h-56 w-56 rounded-full bg-indigo-200/40" />
      <View className="absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-emerald-100/60" />

      <ScrollView
        contentContainerClassName="flex-grow px-6 pb-12 pt-10"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 shadow-lg shadow-blue-500/40">
            <View className="h-9 w-11 rounded-2xl bg-white" />
          </View>

          <Text className="mt-6 text-3xl font-semibold text-slate-900">Welcome back</Text>
          <Text className="mt-2 text-base text-slate-500">Enter your details to continue</Text>
        </View>

        <View className="mt-10 gap-6">
          <View>
            <Text className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Email
            </Text>
            <TextInput
              placeholder="name@example.com"
              placeholderTextColor="#94a3b8"
              className="rounded-full bg-slate-200/60 px-5 py-4 text-base text-slate-800"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View>
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Password
              </Text>
              <Pressable>
                <Text className="text-xs font-semibold text-blue-600">Forgot password?</Text>
              </Pressable>
            </View>
            <TextInput
              placeholder="Your password"
              placeholderTextColor="#94a3b8"
              className="rounded-full bg-slate-200/60 px-5 py-4 text-base text-slate-800"
              secureTextEntry
            />
          </View>
        </View>

        <Pressable
          className="mt-10 items-center rounded-full bg-blue-600 py-4 shadow-lg shadow-blue-500/40"
          onPress={() => {
            signIn();
            router.replace('/(tabs)');
          }}
        >
          <Text className="text-base font-semibold text-white">Sign In &gt;</Text>
        </Pressable>

        <View className="mt-10 flex-row items-center gap-4">
          <View className="h-px flex-1 bg-slate-200" />
          <Text className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Or continue with
          </Text>
          <View className="h-px flex-1 bg-slate-200" />
        </View>

        <View className="mt-6 flex-row gap-4">
          <Pressable className="flex-1 items-center rounded-3xl bg-slate-100 py-4">
            <Text className="text-sm font-semibold text-slate-700">Google</Text>
          </Pressable>
          <Pressable className="flex-1 items-center rounded-3xl bg-slate-100 py-4">
            <Text className="text-sm font-semibold text-slate-700">Apple</Text>
          </Pressable>
        </View>

        <View className="mt-12 flex-row justify-center">
          <Text className="text-sm text-slate-500">New to Fluid?</Text>
          <Link href="/(auth)/welcome" asChild>
            <Pressable>
              <Text className="ml-1 text-sm font-semibold text-blue-600">Create account</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
