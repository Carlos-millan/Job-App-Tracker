import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import ApplicationForm from "../../components/ApplicationForm";

import {
    ApplicationFormData,
    applicationSchema,
} from "../../schemas/applicationSchema";

import { useApplications } from "../../context/ApplicationContext";

export default function EditScreen() {
  const { id } = useLocalSearchParams();

  const { getApplication, updateApplication, deleteApplication } =
    useApplications();

  const application = getApplication(id as string);

  if (!application) {
    return <Text>Application not found</Text>;
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),

    defaultValues: {
      company: application.company,
      jobTitle: application.jobTitle,
      location: application.location,
      dateApplied: application.dateApplied,

      status: application.status,

      salaryMin: application.salaryMin,

      salaryMax: application.salaryMax,

      interviewDate: application.interviewDate,

      offerAmount: application.offerAmount,

      contactEmail: application.contactEmail,

      notes: application.notes,
    },
  });

  const onSubmit = (data: ApplicationFormData) => {
    updateApplication({
      ...application,
      ...data,
    });

    router.back();
  };

  const confirmDelete = () => {
    Alert.alert("Delete Application", "This cannot be undone.", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteApplication(application.id);

          router.back();
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Edit Application</Text>

          <ApplicationForm control={control} errors={errors} />

          <Pressable
            style={styles.saveButton}
            onPress={() => {
              handleSubmit(onSubmit)();
            }}
          >
            <Text style={styles.buttonText}>Save Changes</Text>
          </Pressable>

          <Pressable style={styles.deleteButton} onPress={confirmDelete}>
            <Text style={styles.buttonText}>Delete Application</Text>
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

  saveButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
  },

  deleteButton: {
    backgroundColor: "#dc2626",
    padding: 14,
    borderRadius: 8,
    marginTop: 15,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
