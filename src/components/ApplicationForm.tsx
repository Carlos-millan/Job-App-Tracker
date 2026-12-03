import { Controller, useWatch } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { STATUSES } from "../constants/statuses";

interface Props {
  control: any;
  errors: any;
}

export default function ApplicationForm({ control, errors }: Props) {
  const status = useWatch({
    control,
    name: "status",
  });

  return (
    <View>
      {/* Company */}
      <Text>Company</Text>
      <Controller
        control={control}
        name="company"
        render={({ field }) => (
          <TextInput
            style={[styles.input, errors.company && styles.inputError]}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      <Text style={styles.error}>{errors.company?.message}</Text>

      {/* Job Title */}
      <Text>Job Title</Text>
      <Controller
        control={control}
        name="jobTitle"
        render={({ field }) => (
          <TextInput
            style={[styles.input, errors.jobTitle && styles.inputError]}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      <Text style={styles.error}>{errors.jobTitle?.message}</Text>

      {/* Location */}
      <Text>Location</Text>
      <Controller
        control={control}
        name="location"
        render={({ field }) => (
          <TextInput
            style={[styles.input, errors.location && styles.inputError]}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      <Text style={styles.error}>{errors.location?.message}</Text>

      {/* Date Applied */}
      <Text>Date Applied</Text>
      <Controller
        control={control}
        name="dateApplied"
        render={({ field }) => (
          <TextInput
            style={[styles.input, errors.dateApplied && styles.inputError]}
            placeholder="YYYY-MM-DD"
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />
      <Text style={styles.error}>{errors.dateApplied?.message}</Text>

      {/* Status */}
      <Text>Status</Text>

      <Controller
        control={control}
        name="status"
        render={({ field }) => (
          <View style={styles.statusRow}>
            {STATUSES.map((item) => (
              <Pressable
                key={item}
                style={[
                  styles.statusButton,
                  field.value === item && styles.selectedStatus,
                ]}
                onPress={() => field.onChange(item)}
              >
                <Text>{item}</Text>
              </Pressable>
            ))}
          </View>
        )}
      />

      {/* Salary Fields */}
      <Text>Salary Minimum</Text>
      <Controller
        control={control}
        name="salaryMin"
        render={({ field }) => (
          <TextInput
            style={[styles.input, errors.salaryMin && styles.inputError]}
            keyboardType="numeric"
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />

      <Text style={styles.error}>{errors.salaryMin?.message}</Text>

      <Text>Salary Maximum</Text>
      <Controller
        control={control}
        name="salaryMax"
        render={({ field }) => (
          <TextInput
            style={[styles.input, errors.salaryMax && styles.inputError]}
            keyboardType="numeric"
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />

      <Text style={styles.error}>{errors.salaryMax?.message}</Text>

      {/* Interview Date */}
      {status === "Interview" && (
        <>
          <Text>Interview Date</Text>

          <Controller
            control={control}
            name="interviewDate"
            render={({ field }) => (
              <TextInput
                style={[
                  styles.input,
                  errors.interviewDate && styles.inputError,
                ]}
                placeholder="YYYY-MM-DD"
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />

          <Text style={styles.error}>{errors.interviewDate?.message}</Text>
        </>
      )}

      {/* Offer Amount */}
      {status === "Offer" && (
        <>
          <Text>Offer Amount</Text>

          <Controller
            control={control}
            name="offerAmount"
            render={({ field }) => (
              <TextInput
                style={[styles.input, errors.offerAmount && styles.inputError]}
                keyboardType="numeric"
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />

          <Text style={styles.error}>{errors.offerAmount?.message}</Text>
        </>
      )}

      {/* Email */}
      <Text>Contact Email</Text>

      <Controller
        control={control}
        name="contactEmail"
        render={({ field }) => (
          <TextInput
            style={[styles.input, errors.contactEmail && styles.inputError]}
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />

      <Text style={styles.error}>{errors.contactEmail?.message}</Text>

      {/* Notes */}
      <Text>Notes</Text>

      <Controller
        control={control}
        name="notes"
        render={({ field }) => (
          <TextInput
            style={[
              styles.input,
              styles.notes,
              errors.notes && styles.inputError,
            ]}
            multiline
            value={field.value}
            onChangeText={field.onChange}
          />
        )}
      />

      <Text style={styles.error}>{errors.notes?.message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },

  error: {
    color: "red",
    marginBottom: 10,
  },

  notes: {
    height: 100,
    textAlignVertical: "top",
  },

  statusRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
  },

  statusButton: {
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    marginBottom: 10,
    borderRadius: 8,
  },

  selectedStatus: {
    backgroundColor: "#bfdbfe",
  },
  inputError: {
    borderColor: "#dc2626",
    borderWidth: 2,
  },
});
