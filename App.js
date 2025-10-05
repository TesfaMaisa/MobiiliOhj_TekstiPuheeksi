import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';
import * as Speech from 'expo-speech';
import { useState } from 'react';
import { Picker } from '@react-native-picker/picker';

export default function App() {

  const [say, setSay] = useState('');
  const [language, setLanguage] = useState('fi');

  const speak = () => {
    Speech.speak(say, { language: language })
    console.log(Speech.getAvailableVoicesAsync())
  };

  return (
    <View style={styles.container}>
      <Text style={{ fontWeight: 'bold', fontSize: 20 }}>TEXT TO SPEECH</Text>
      <View style={{ marginTop: 50 }}>
        <TextInput placeholder='What to say?' returnKeyType='done' onChangeText={text => setSay(text)} value={say} />
      </View>
      <Picker style={{ height: 200, width: 500 }} selectedValue={language} onValueChange={(itemValue) => setLanguage(itemValue)}>
        <Picker.Item label='Finnish' value="fi" />
        <Picker.Item label='Swedish' value="sv" />
        <Picker.Item label='English' value="en" />
        <Picker.Item label='Chinese' value="zh" />
        <Picker.Item label='Japanese' value="ja" />
      </Picker>
      <Button title='Press' onPress={speak} />
      <StatusBar style="auto" />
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
