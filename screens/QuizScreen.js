import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import axios from 'axios';

export default function QuizScreen() {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const generateQuiz = async () => {
    if (!topic) return;
    setLoading(true);
    try {
      const res = await axios.post('http://192.168.1.8:5000/api/quiz/generate', { topic });
      setQuiz(res.data);
      setAnswers({});
      setSubmitted(false);
    } catch (e) {
      // Mock Quiz
      setQuiz({
        questions: [
          { question: `Mock Question about ${topic}?`, options: ['A', 'B', 'C', 'D'], correctAnswer: 'A' }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const selectAnswer = (qIndex, option) => {
    if (submitted) return;
    setAnswers({ ...answers, [qIndex]: option });
  };

  const submitQuiz = () => {
    setSubmitted(true);
    // You could send score to backend here
  };

  if (!quiz) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Generate a Practice Quiz</Text>
        <TextInput 
          style={styles.input}
          placeholder="e.g., Photosynthesis, Algebra"
          placeholderTextColor={theme.colors.textSecondary}
          value={topic}
          onChangeText={setTopic}
        />
        <TouchableOpacity style={styles.button} onPress={generateQuiz}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Generate Quiz</Text>}
        </TouchableOpacity>
      </View>
    );
  }

  let score = 0;
  if (submitted) {
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) score++;
    });
  }

  return (
    <View style={styles.container}>
      {quiz.questions.map((q, i) => (
        <View key={i} style={styles.questionCard}>
          <Text style={styles.questionText}>{i+1}. {q.question}</Text>
          {q.options.map((opt, oIndex) => {
            const isSelected = answers[i] === opt;
            const isCorrect = submitted && opt === q.correctAnswer;
            const isWrong = submitted && isSelected && opt !== q.correctAnswer;
            
            let btnStyle = [styles.optionBtn];
            if (isSelected) btnStyle.push(styles.optionSelected);
            if (isCorrect) btnStyle.push(styles.optionCorrect);
            if (isWrong) btnStyle.push(styles.optionWrong);

            return (
              <TouchableOpacity key={oIndex} style={btnStyle} onPress={() => selectAnswer(i, opt)}>
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            )
          })}
        </View>
      ))}

      {submitted ? (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>You scored {score}/{quiz.questions.length}!</Text>
          <TouchableOpacity style={styles.button} onPress={() => setQuiz(null)}>
            <Text style={styles.buttonText}>Generate Another</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.button} onPress={submitQuiz}>
          <Text style={styles.buttonText}>Submit Quiz</Text>
        </TouchableOpacity>
      )}
    </View>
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
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    backgroundColor: theme.colors.card,
    color: theme.colors.text,
    padding: 16,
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
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  questionCard: {
    backgroundColor: theme.colors.card,
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  questionText: {
    color: theme.colors.text,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 12,
  },
  optionBtn: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 8,
  },
  optionSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.isDark ? 'rgba(88,101,242,0.2)' : 'rgba(88,101,242,0.1)',
  },
  optionCorrect: {
    borderColor: '#4caf50',
    backgroundColor: 'rgba(76,175,80,0.2)',
  },
  optionWrong: {
    borderColor: '#f44336',
    backgroundColor: 'rgba(244,67,54,0.2)',
  },
  optionText: {
    color: theme.colors.text,
  },
  resultBox: {
    alignItems: 'center',
    marginTop: 20,
  },
  resultText: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  }
});
