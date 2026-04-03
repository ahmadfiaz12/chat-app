import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VerifyScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="flex-1 items-center justify-center px-6">
        <View className="w-full rounded-3xl bg-white p-6 shadow-lg shadow-slate-200">
          <Text className="text-2xl font-semibold text-slate-900">Verify your account</Text>
          <Text className="mt-2 text-sm text-slate-500">
            Enter the code we sent to your email to finish setting up your account.
          </Text>

          <Pressable className="mt-6 items-center rounded-full bg-blue-600 py-3">
            <Text className="text-base font-semibold text-white">Continue</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
