import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/auth-context';

export default function SignupScreen() {
  const router = useRouter();
  const { signIn } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-slate-50 dark:bg-black">
      <View className="absolute -top-20 right-0 h-56 w-56 rounded-full bg-indigo-200/40 dark:bg-indigo-900/30" />
      <View className="absolute -bottom-24 -left-12 h-64 w-64 rounded-full bg-emerald-100/60 dark:bg-emerald-900/20" />

      <ScrollView
        contentContainerClassName="flex-grow px-6 pb-12 pt-10"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 shadow-lg shadow-blue-500/40">
            <View className="h-9 w-11 rounded-2xl bg-white" />
          </View>

          <Text className="mt-6 text-3xl font-semibold text-slate-900 dark:text-white">
            Create account
          </Text>
          <Text className="mt-2 text-base text-slate-500 dark:text-slate-400">
            Sign up to get started
          </Text>
        </View>

        <View className="mt-10 gap-6">
          <View>
            <Text className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Full Name
            </Text>
            <TextInput
              placeholder="John Doe"
              placeholderTextColor="#64748b"
              className="rounded-full bg-slate-200/60 px-5 py-4 text-base text-slate-800 dark:bg-white/10 dark:text-white"
              autoCapitalize="words"
            />
          </View>

          <View>
            <Text className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Email
            </Text>
            <TextInput
              placeholder="name@example.com"
              placeholderTextColor="#64748b"
              className="rounded-full bg-slate-200/60 px-5 py-4 text-base text-slate-800 dark:bg-white/10 dark:text-white"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View>
            <Text className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Password
            </Text>
            <TextInput
              placeholder="Create a password"
              placeholderTextColor="#64748b"
              className="rounded-full bg-slate-200/60 px-5 py-4 text-base text-slate-800 dark:bg-white/10 dark:text-white"
              secureTextEntry
            />
          </View>

          <View>
            <Text className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Confirm Password
            </Text>
            <TextInput
              placeholder="Repeat your password"
              placeholderTextColor="#64748b"
              className="rounded-full bg-slate-200/60 px-5 py-4 text-base text-slate-800 dark:bg-white/10 dark:text-white"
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
          <Text className="text-base font-semibold text-white">Create Account &gt;</Text>
        </Pressable>

        <View className="mt-12 flex-row justify-center">
          <Text className="text-sm text-slate-500 dark:text-slate-400">Already have an account?</Text>
          <Link href="/(auth)/login" asChild>
            <Pressable>
              <Text className="ml-1 text-sm font-semibold text-blue-600">Sign in</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}