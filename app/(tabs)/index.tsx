import { useRouter } from 'expo-router';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

// --- IMPORT DARI FOLDER LUAR ---
import { ThemedText } from '../../components/themed-text';
import { ThemedView } from '../../components/themed-view';
import { auth } from '../../lib/firebase';

// Interface dengan status 'completed'
interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
}

export default function HomeScreen() {
  const router = useRouter();
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Auth Guard
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.replace('/login'); 
      } else {
        setUserEmail(user.email); 
      }
    });
    return unsub;
  }, [router]);

  // Fungsi Tambah Tugas
  const addTodo = () => {
    if (task.trim().length > 0) {
      setTodos([...todos, { 
        id: Date.now().toString(), 
        text: task, 
        completed: false 
      }]);
      setTask('');
    }
  };

  // Fungsi Toggle Checklist
  const toggleTodo = (id: string) => {
    setTodos(todos.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // Fungsi Hapus Tugas (Bonus agar UI lebih bersih)
  const deleteTodo = (id: string) => {
    setTodos(todos.filter(item => item.id !== id));
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/login');
    } catch (error) {
      Alert.alert("Error", "Gagal logout");
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">My Todo List</ThemedText>
        <ThemedText style={styles.userSubtitle}>Login as: {userEmail}</ThemedText>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Tulis tugas baru..."
          value={task}
          onChangeText={setTask}
          placeholderTextColor="#888"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <ThemedText style={styles.addButtonText}>Tambah</ThemedText>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.todoItem, item.completed && styles.todoItemCompleted]}>
            <TouchableOpacity 
              style={styles.todoContent} 
              onPress={() => toggleTodo(item.id)}
            >
              {/* Custom Checkbox */}
              <View style={[styles.checkbox, item.completed && styles.checkboxChecked]}>
                {item.completed && <ThemedText style={styles.checkMark}>✓</ThemedText>}
              </View>
              
              {/* Text Tugas */}
              <ThemedText style={[
                styles.todoText, 
                item.completed && styles.textCompleted
              ]}>
                {item.text}
              </ThemedText>
            </TouchableOpacity>

            {/* Tombol Hapus Sederhana */}
            <TouchableOpacity onPress={() => deleteTodo(item.id)}>
              <ThemedText style={styles.deleteText}>✕</ThemedText>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <ThemedText style={styles.emptyText}>Belum ada tugas.</ThemedText>
        }
      />

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <ThemedText style={styles.logoutText}>Logout Account</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, paddingTop: 60 },
  header: { marginBottom: 25 },
  userSubtitle: { fontSize: 14, opacity: 0.7, marginTop: 5 },
  inputContainer: { flexDirection: 'row', marginBottom: 25 },
  input: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#ddd', 
    borderRadius: 12, 
    padding: 12, 
    marginRight: 10,
    backgroundColor: '#fff',
    color: '#000'
  },
  addButton: { 
    backgroundColor: '#0a7ea4', 
    paddingHorizontal: 20, 
    borderRadius: 12, 
    justifyContent: 'center' 
  },
  addButtonText: { color: 'white', fontWeight: 'bold' },
  
  // Gaya Item List
  todoItem: { 
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15, 
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 12,
    marginBottom: 10,
    justifyContent: 'space-between'
  },
  todoItemCompleted: { opacity: 0.5 },
  todoContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  
  // Gaya Checkbox
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#0a7ea4',
    borderRadius: 6,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: { backgroundColor: '#0a7ea4' },
  checkMark: { color: 'white', fontSize: 14, fontWeight: 'bold' },
  
  // Gaya Teks
  todoText: { fontSize: 16 },
  textCompleted: { textDecorationLine: 'line-through', color: '#888' },
  deleteText: { color: '#ff4444', fontSize: 18, fontWeight: 'bold', paddingHorizontal: 5 },
  
  emptyText: { textAlign: 'center', marginTop: 30, opacity: 0.5 },
  logoutButton: { 
    backgroundColor: '#ff4444', 
    padding: 16, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 15 
  },
  logoutText: { color: 'white', fontWeight: 'bold' }
});