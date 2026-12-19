import React from "react";
import ErrorState from "../components/ErrorState";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return <ErrorState title="Page not found" message="The page you're looking for doesn't exist." homeLink />;
}
