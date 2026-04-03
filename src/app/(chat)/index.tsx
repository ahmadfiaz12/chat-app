import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatHomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="flex-1 items-center justify-center px-6">
        <View className="rounded-3xl bg-white px-6 py-5 shadow-lg shadow-slate-200">
          <Text className="text-xl font-semibold text-slate-900">Chat coming online</Text>
          <Text className="mt-2 text-sm text-slate-500">
            Your conversations will land here once the flow is connected.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
