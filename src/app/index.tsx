import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";

import { STATUS_COLORS } from "../constants/statuses";
import { useApplications } from "../context/ApplicationContext";

export default function HomeScreen() {
  const { applications } = useApplications();

  const [filter, setFilter] = useState("All");

  const filteredApplications =
    filter === "All"
      ? applications
      : applications.filter((app) => app.status === filter);

  const sortedApplications = [...filteredApplications].sort((a, b) =>
    b.dateApplied.localeCompare(a.dateApplied),
  );

  const summary = {
    total: applications.length,

    applied: applications.filter((a) => a.status === "Applied").length,

    interview: applications.filter((a) => a.status === "Interview").length,

    offer: applications.filter((a) => a.status === "Offer").length,

    rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  const filters = ["All", "Applied", "Interview", "Offer", "Rejected"];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Job Application Tracker</Text>

      {/* Summary */}
      <View style={styles.summary}>
        <Text>Total: {summary.total}</Text>

        <Text>Applied: {summary.applied}</Text>

        <Text>Interview: {summary.interview}</Text>

        <Text>Offer: {summary.offer}</Text>

        <Text>Rejected: {summary.rejected}</Text>
      </View>

      {/* Filters */}
      <View style={styles.filterRow}>
        {filters.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.filterButton,

              filter === item && styles.activeFilter,
            ]}
            onPress={() => setFilter(item)}
          >
            <Text>{item}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.addButton} onPress={() => router.push("/add")}>
        <Text style={styles.addButtonText}>Add Application</Text>
      </Pressable>

      {sortedApplications.length === 0 ? (
        <Text style={styles.emptyText}>No applications found.</Text>
      ) : (
        <FlatList
          data={sortedApplications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable onPress={() => router.push(`/edit/${item.id}`)}>
              <View style={styles.card}>
                <Text style={styles.company}>{item.company}</Text>

                <Text>{item.jobTitle}</Text>

                <Text
                  style={{
                    color: STATUS_COLORS[item.status],
                    fontWeight: "bold",
                  }}
                >
                  {item.status}
                </Text>

                <Text>{item.dateApplied}</Text>
              </View>
            </Pressable>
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

  summary: {
    marginBottom: 20,
    padding: 15,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: "#ddd",
  },

  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
  },

  filterButton: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },

  activeFilter: {
    backgroundColor: "#bfdbfe",
  },

  addButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
  },

  addButtonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },

  card: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
  },

  company: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 5,
  },
});
