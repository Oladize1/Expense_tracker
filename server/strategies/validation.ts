export interface ValidationStrategy {
  validate(data: { email: string; password: string }): string | null;
}

export class NotEmptyFieldsValidation implements ValidationStrategy {
  validate(data: { email: string; password: string }): string | null {
    if (!data.email.trim() || !data.password.trim()) {
      return "All fields are required";
    }
    return null;
  }
}

export class InvalidEmailFieldValidation implements ValidationStrategy {
  validate(data: { email: string; password: string }): string | null {
    if (!data.email.trim().includes("@gmail.com")) {
      return "invalid email format";
    }
    return null;
  }
}

export class InvalidPasswordFieldValidation implements ValidationStrategy {
  validate(data: { email: string; password: string }): string | null {
    if (data.password.length < 8) {
      return "password length is must be greater than or equal to 8";
    }
    return null;
  }
}