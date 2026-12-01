import AsyncStorage from "@react-native-async-storage/async-storage";
import { Application } from "../types/Application";

const STORAGE_KEY = "jobApplications";

export const saveApplications = async (
  applications: Application[],
): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch (error) {
    console.error("Error saving applications:", error);
  }
};

export const loadApplications = async (): Promise<Application[]> => {
  try {
    const storedData = await AsyncStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      return [];
    }

    return JSON.parse(storedData);
  } catch (error) {
    console.error("Error loading applications:", error);
    return [];
  }
};

export const clearApplications = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing applications:", error);
  }
};
