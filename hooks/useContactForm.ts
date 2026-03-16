"use client";

import { FormEvent, useCallback, useState } from "react";

import { apiUrl } from "@/lib/constants";

export type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  budgetRange: string;
  message: string;
  agreed: boolean;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export type ContactFormStatus = "idle" | "loading" | "success" | "error";

export interface UseContactFormResult {
  formData: ContactFormData;
  errors: ContactFormErrors;
  status: ContactFormStatus;
  errorMessage: string;
  handleChange: <K extends keyof ContactFormData>(field: K, value: ContactFormData[K]) => void;
  handleSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  reset: () => void;
}

const initialFormState: ContactFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  budgetRange: "",
  message: "",
  agreed: false,
};

export function useContactForm(): UseContactFormResult {
  const [formData, setFormData] = useState<ContactFormData>(initialFormState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const validateForm = useCallback((): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};

    if (!formData.firstName.trim() || formData.firstName.trim().length < 2) {
      nextErrors.firstName = "First name must be at least 2 characters.";
    }
    if (!formData.lastName.trim() || formData.lastName.trim().length < 2) {
      nextErrors.lastName = "Last name must be at least 2 characters.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = "Subject is required.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 20) {
      nextErrors.message = "Message must be at least 20 characters.";
    }
    if (!formData.agreed) {
      nextErrors.agreed = "You must agree to be contacted.";
    }

    return nextErrors;
  }, [formData]);

  const handleChange = useCallback(
    <K extends keyof ContactFormData>(field: K, value: ContactFormData[K]): void => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const { [field]: _removed, ...rest } = prev;
        return rest;
      });
    },
    [],
  );

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();

      const validationErrors = validateForm();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        setStatus("error");
        setErrorMessage("Please fix the highlighted errors and try again.");
        return;
      }

      setStatus("loading");
      setErrorMessage("");

      try {
        const response = await fetch(`${apiUrl}/api/contact/send`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: formData.email,
            phone: formData.phone || undefined,
            subject: formData.subject,
            budget_range: formData.budgetRange || undefined,
            message: formData.message,
          }),
        });

        if (!response.ok) {
          const data = (await response.json().catch(() => null)) as { detail?: string } | null;
          const detail = data?.detail ?? "Something went wrong. Please try again.";
          setStatus("error");
          setErrorMessage(detail);
          return;
        }

        setStatus("success");
      } catch (error) {
        console.error("Failed to send contact message", error);
        setStatus("error");
        setErrorMessage("Unable to send message. Please try again or contact via email.");
      }
    },
    [formData, validateForm],
  );

  const reset = useCallback((): void => {
    setFormData(initialFormState);
    setErrors({});
    setStatus("idle");
    setErrorMessage("");
  }, []);

  return {
    formData,
    errors,
    status,
    errorMessage,
    handleChange,
    handleSubmit,
    reset,
  };
}

