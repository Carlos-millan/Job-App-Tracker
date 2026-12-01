import React, { createContext, useContext, useEffect, useState } from "react";

import { Application } from "../types/Application";

import {
    loadApplications,
    saveApplications,
} from "../storage/applicationStorage";

interface ApplicationContextType {
  applications: Application[];

  addApplication: (application: Application) => void;

  updateApplication: (application: Application) => void;

  deleteApplication: (id: string) => void;

  getApplication: (id: string) => Application | undefined;
}

const ApplicationContext = createContext<ApplicationContextType | null>(null);

export const ApplicationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    const fetchApplications = async () => {
      const data = await loadApplications();

      setApplications(data);
    };

    fetchApplications();
  }, []);

  useEffect(() => {
    saveApplications(applications);
  }, [applications]);

  const addApplication = (application: Application) => {
    setApplications((prev) => [application, ...prev]);
  };

  const updateApplication = (updatedApplication: Application) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === updatedApplication.id ? updatedApplication : app,
      ),
    );
  };

  const deleteApplication = (id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  const getApplication = (id: string) => {
    return applications.find((app) => app.id === id);
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        addApplication,
        updateApplication,
        deleteApplication,
        getApplication,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};

export const useApplications = () => {
  const context = useContext(ApplicationContext);

  if (!context) {
    throw new Error("useApplications must be used within ApplicationProvider");
  }

  return context;
};
