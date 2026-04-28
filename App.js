import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Image, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  return (
    <LinearGradient
      colors={['#124A7A', '#0D3A63', '#081F3A']}
      style={styles.container}
    >

      <Image source={require('./assets/unicopa.png')} style={{ width: 255, height: 60, marginTop: 50 }} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  logo: {
    width: 255,
    height: 60,
    marginTop: 50,
    resizeMode: 'contain',
  }
});
