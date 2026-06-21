import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, ScrollView } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import axios from 'axios';

export default function PlanScreen() {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const [date, setDate] = useState('');
  const [subjects, setSubjects] = useState('');
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    if (!date || !subjects) return;
    setLoading(true);
    try {
      const res = await axios.post('http://192.168.1.8:5000/api/plan/generate', {
        examDate: date,
        subjects: subjects.split(',')
      });
      setPlan(res.data.plan);
    } catch (e) {
      setPlan("[Mock Plan]\nWeek 1: Focus on basics\nWeek 2: Practice exams");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Study Plan Generator</Text>
      
      {!plan ? (
        <View style={styles.card}>
          <Text style={styles.label}>EXAM DATE</Text>
          <TextInput 
            style={styles.input}
            placeholder="e.g., Oct 15"
            placeholderTextColor={theme.colors.textSecondary}
            value={date}
            onChangeText={setDate}
          />

          <Text style={styles.label}>SUBJECTS (comma separated)</Text>
          <TextInput 
            style={styles.input}
            placeholder="e.g., Math, History"
            placeholderTextColor={theme.colors.textSecondary}
            value={subjects}
            onChangeText={setSubjects}
          />

          <TouchableOpacity style={styles.button} onPress={generatePlan}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Generate Plan</Text>}
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.planCard}>
          <Text style={styles.planText}>{plan}</Text>
          <TouchableOpacity style={[styles.button, {marginTop: 16}]} onPress={() => setPlan(null)}>
            <Text style={styles.buttonText}>Create New Plan</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: theme.colors.background,
  },
  title: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    backgroundColor: theme.colors.card,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  label: {
    color: theme.colors.textSecondary,
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: theme.colors.background,
    color: theme.colors.text,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 16,
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  planCard: {
    backgroundColor: theme.colors.card,
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  planText: {
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 24,
  }
});
