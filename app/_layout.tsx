// app/_layout.tsx
import { Slot } from "expo-router";
import React from "react";
import { AuthProvider } from "../authContext";

export default function Layout() {
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}
