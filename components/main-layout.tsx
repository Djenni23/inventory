import React from "react";
import Navbar from "./navbar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="p-6">
      <Navbar />
      {children}
      <footer>hello footer</footer>
    </div>
  );
}
