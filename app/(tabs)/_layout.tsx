import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider
} from '@react-navigation/native';
import { Stack } from 'expo-router';
import { useColorScheme } from '../../hooks/use-color-scheme';

export default function RootLayout() {
  // Deteksi tema HP (gelap/terang) agar aplikasi mengikuti sistem
  const colorScheme = useColorScheme();

  return (
    // ThemeProvider memastikan komponen "Themed" yang kita buat tadi 
    // tahu kapan harus berubah warna
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Halaman Login: Muncul pertama kali jika belum login */}
        <Stack.Screen name="login" options={{ title: 'Login' }} />
        
        {/* Halaman Register */}
        <Stack.Screen name="register" options={{ title: 'Register' }} />
        
        {/* Folder (tabs): Berisi halaman utama Todo List */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}