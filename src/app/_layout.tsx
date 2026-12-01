import { Stack } from "expo-router";
import { ApplicationProvider } from "../context/ApplicationContext";

export default function RootLayout() {
  return (
    <ApplicationProvider>
      <Stack />
    </ApplicationProvider>
  );
}
