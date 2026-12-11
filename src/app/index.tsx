import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import StopWatch from '@/components/StopWatch';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <StopWatch/>
      </View>
    </SafeAreaView>
  );
}