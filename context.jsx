
import React from "react";
import { DataContext } from "./DataContext";

export const DataProvider = ({ children }) => {
  const data = {
    message: "Hello from Parent Component!",
    name: " Sai Raghavendra"
  };

  return (
    <DataContext.Provider value={data}>
      {children}
    </DataContext.Provider>
  );
};