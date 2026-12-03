import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
} from "react-native";

import { router } from "expo-router";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import ApplicationForm from "../components/ApplicationForm";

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
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Add Application</Text>

          <ApplicationForm control={control} errors={errors} />

          <Pressable
            style={styles.button}
            onPress={() => {
              handleSubmit(onSubmit)();
            }}
          >
            <Text style={styles.buttonText}>Save Application</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  container: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
