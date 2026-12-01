import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput
} from "react-native";

import {
    ApplicationFormData,
    applicationSchema,
} from "../schemas/applicationSchema";

import { useApplications } from "../context/ApplicationContext";

export default function AddScreen() {
  const { addApplication } = useApplications();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      company: "",
      jobTitle: "",
      location: "",
      dateApplied: "",
      status: "Applied",
      salaryMin: "",
      salaryMax: "",
      interviewDate: "",
      offerAmount: "",
      contactEmail: "",
      notes: "",
    },
  });

  const onSubmit = (data: ApplicationFormData) => {
    addApplication({
      ...data,
      id: Date.now().toString(),
    });

    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add Application</Text>

      <Text style={styles.label}>Company</Text>
      <Controller
        control={control}
        name="company"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.company && (
        <Text style={styles.error}>{errors.company.message}</Text>
      )}

      <Text style={styles.label}>Job Title</Text>
      <Controller
        control={control}
        name="jobTitle"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.jobTitle && (
        <Text style={styles.error}>{errors.jobTitle.message}</Text>
      )}

      <Text style={styles.label}>Location</Text>
      <Controller
        control={control}
        name="location"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.location && (
        <Text style={styles.error}>{errors.location.message}</Text>
      )}

      <Text style={styles.label}>Date Applied</Text>
      <Controller
        control={control}
        name="dateApplied"
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.dateApplied && (
        <Text style={styles.error}>{errors.dateApplied.message}</Text>
      )}

      <Pressable
        style={styles.button}
        onPress={() => {
          handleSubmit(onSubmit)();
        }}
      >
        <Text style={styles.buttonText}>Save Application</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  label: {
    marginBottom: 5,
    fontWeight: "600",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },

  error: {
    color: "red",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
