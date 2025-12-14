import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  console.log('Expo React Native')

  const name = 'jin'
  const isFullname = false

  const add = (a,b) => {
    return a + b
  }

  return (
    <View style={styles.container}
      // 여는 태그 주석
    >
      {/* 일반 주석 */}
      <Text>My First React Native</Text>
      <Text>My name is {name}</Text>
      <Text>1 + 2 = {add(1,2)}</Text>
      <Text>{isFullname === true ? name + 'yerom' : name}</Text>
      <StatusBar style="auto" 
      // 스스로 닫는 태그 주석
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
