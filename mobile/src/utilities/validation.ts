import { FieldValues, Path, RegisterOptions } from "react-hook-form";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ValidationRule<TFieldValues extends FieldValues, TName extends Path<TFieldValues>> = RegisterOptions<
  TFieldValues,
  TName
>;

export const validation = {
  required: <TFieldValues extends FieldValues, TName extends Path<TFieldValues>>(
    label: string
  ): ValidationRule<TFieldValues, TName> => ({
    required: `${label} is required`
  }),

  email: <TFieldValues extends FieldValues, TName extends Path<TFieldValues>>(): ValidationRule<
    TFieldValues,
    TName
  > => ({
    required: "Email is required",
    pattern: {
      value: emailRegex,
      message: "Please enter a valid email address"
    }
  }),

  password: <TFieldValues extends FieldValues, TName extends Path<TFieldValues>>(): ValidationRule<
    TFieldValues,
    TName
  > => ({
    required: "Password is required",
    minLength: {
      value: 6,
      message: "Password must be at least 6 characters"
    }
  }),

  confirmPassword: <TFieldValues extends FieldValues, TName extends Path<TFieldValues>>(
    getPassword: () => string
  ): ValidationRule<TFieldValues, TName> => ({
    required: "Confirm password is required",
    validate: (value: string) => value === getPassword() || "Passwords do not match"
  }),

  expenseInput: <TFieldValues extends FieldValues, TName extends Path<TFieldValues>>(): ValidationRule<
    TFieldValues,
    TName
  > => ({
    required: "Expense description is required",
    minLength: {
      value: 3,
      message: "Please add a valid expense description"
    }
  })
};
