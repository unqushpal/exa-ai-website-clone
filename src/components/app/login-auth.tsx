"use client";
import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormData {
  name: string;
  email: string;
  password: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  general?: string;
}

export const LoginAuth: React.FC = () => {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, isLoading } = useAuth();

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    // Name validation for signup
    if (tab === "signup") {
      if (!formData.name) {
        newErrors.name = "Name is required";
      } else if (formData.name.length < 2) {
        newErrors.name = "Name must be at least 2 characters";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      await login(formData.email, formData.password, tab === "signup" ? formData.name : undefined);
    } catch (error) {
      setErrors({ general: "Authentication failed. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTabChange = (newTab: "login" | "signup") => {
    setTab(newTab);
    setErrors({});
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div className="min-h-[calc(100dvh-0px)] flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col items-center">
          <div className="mb-3 h-10 w-10 rounded-md bg-[var(--color-primary)]" />
          <h2 className="text-xl font-semibold">LearnSphere</h2>
        </div>
        
        <div className="mb-6 flex gap-6 border-b">
          <button
            className={`pb-3 text-sm font-medium transition-colors ${
              tab === "login"
                ? "text-black border-b-2 border-[var(--color-primary)]"
                : "text-[var(--color-light-gray)] hover:text-[var(--color-medium-gray)]"
            }`}
            onClick={() => handleTabChange("login")}
            type="button"
          >
            Login
          </button>
          <button
            className={`pb-3 text-sm font-medium transition-colors ${
              tab === "signup"
                ? "text-black border-b-2 border-[var(--color-primary)]"
                : "text-[var(--color-light-gray)] hover:text-[var(--color-medium-gray)]"
            }`}
            onClick={() => handleTabChange("signup")}
            type="button"
          >
            Sign Up
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {errors.general && (
            <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
              {errors.general}
            </div>
          )}

          {tab === "signup" && (
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Your name"
                aria-invalid={!!errors.name}
                disabled={isSubmitting || isLoading}
              />
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name}</p>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
              disabled={isSubmitting || isLoading}
            />
            {errors.email && (
              <p className="text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              placeholder={tab === "login" ? "••••••••" : "Create a password"}
              aria-invalid={!!errors.password}
              disabled={isSubmitting || isLoading}
              autoComplete={tab === "login" ? "current-password" : "new-password"}
            />
            {errors.password && (
              <p className="text-sm text-red-600">{errors.password}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting || isLoading}
            size="lg"
          >
            {isSubmitting || isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                {tab === "login" ? "Signing in..." : "Creating account..."}
              </>
            ) : (
              tab === "login" ? "Login" : "Create Account"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};