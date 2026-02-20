import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useState } from "react";

const gradePoints = {
  "A": 4.0,
  "B+": 3.5,
  "B": 3.0,
  "C+": 2.5,
  "C": 2.0,
  "D": 1.0,
  "F": 0.0,
};

export default function GPACalculator() {
  const [courses, setCourses] = useState([
    { name: "", credit: "", grade: "A" }
  ]);

  const [result, setResult] = useState(null);

  const addCourse = () => {
    setCourses([...courses, { name: "", credit: "", grade: "A" }]);
  };

  const removeCourse = (index) => {
    const updated = courses.filter((_, i) => i !== index);
    setCourses(updated);
  };

  const updateCourse = (index, field, value) => {
    const updated = [...courses];
    updated[index][field] = value;
    setCourses(updated);
  };

  const calculateGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    courses.forEach(course => {
      const credit = parseFloat(course.credit);
      const point = gradePoints[course.grade];

      if (!isNaN(credit)) {
        totalCredits += credit;
        totalPoints += credit * point;
      }
    });

    const cgpa = (totalPoints / totalCredits).toFixed(2);

    let classification = "Average";
    if (cgpa >= 3.5) classification = "Excellent";
    else if (cgpa >= 3.0) classification = "Good";

    setResult({
      totalCourses: courses.length,
      totalCredits,
      cgpa,
      classification,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>GPA Calculator</Text>

      {courses.map((course, index) => (
        <View key={index} style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Course Name"
            value={course.name}
            onChangeText={(v) => updateCourse(index, "name", v)}
          />

          <TextInput
            style={styles.input}
            placeholder="Credit Hours"
            keyboardType="numeric"
            value={course.credit}
            onChangeText={(v) => updateCourse(index, "credit", v)}
          />

          <View style={styles.gradeRow}>
            {Object.keys(gradePoints).map(g => (
              <TouchableOpacity
                key={g}
                style={[
                  styles.gradeBtn,
                  course.grade === g && styles.gradeActive
                ]}
                onPress={() => updateCourse(index, "grade", g)}
              >
                <Text style={styles.gradeText}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {courses.length > 1 && (
            <TouchableOpacity onPress={() => removeCourse(index)}>
              <Text style={styles.remove}>Remove</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      <TouchableOpacity style={styles.addBtn} onPress={addCourse}>
        <Text style={styles.btnText}>+ Add Course</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.calcBtn} onPress={calculateGPA}>
        <Text style={styles.btnText}>Calculate CGPA</Text>
      </TouchableOpacity>

      {result && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>CGPA Summary</Text>
          <Text>Total Courses: {result.totalCourses}</Text>
          <Text>Total Credit Hours: {result.totalCredits}</Text>
          <Text style={styles.cgpa}>CGPA: {result.cgpa}</Text>
          <Text>Classification: {result.classification}</Text>
        </View>
      )}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f8fafc",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  gradeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 10,
  },
  gradeBtn: {
    borderWidth: 1,
    borderColor: "#94a3b8",
    padding: 6,
    borderRadius: 6,
  },
  gradeActive: {
    backgroundColor: "#2563eb",
  },
  gradeText: {
    color: "#000",
  },
  remove: {
    color: "red",
    textAlign: "right",
  },
  addBtn: {
    backgroundColor: "#22c55e",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  calcBtn: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  resultBox: {
    backgroundColor: "#e0f2fe",
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  cgpa: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
  },
});