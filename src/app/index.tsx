import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";
import { useApplications } from "../context/ApplicationContext";

export default function HomeScreen() {
  const { applications } = useApplications();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Job Application Tracker</Text>

      <Pressable style={styles.button} onPress={() => router.push("/add")}>
        <Text style={styles.buttonText}>Add Application</Text>
      </Pressable>

      {applications.length === 0 ? (
        <Text style={styles.emptyText}>No applications yet.</Text>
      ) : (
        <FlatList
          data={applications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.company}>{item.company}</Text>

              <Text>{item.jobTitle}</Text>

              <Text>{item.status}</Text>

              <Text>{item.dateApplied}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },

  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },

  company: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
