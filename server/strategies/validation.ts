export interface ValidationStrategy {
  validate(data: { email: string; password: string }): string | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class NotEmptyFieldsValidation implements ValidationStrategy {
  validate(data: { email: string; password: string }): string | null {
    if (
      typeof data.email !== "string" ||
      typeof data.password !== "string" ||
      !data.email.trim() ||
      !data.password.trim()
    ) {
      return "All fields are required";
    }
    return null;
  }
}

export class InvalidEmailFieldValidation implements ValidationStrategy {
  validate(data: { email: string; password: string }): string | null {
    if (typeof data.email !== "string" || !EMAIL_REGEX.test(data.email.trim())) {
      return "invalid email format";
    }
    return null;
  }
}

export class InvalidPasswordFieldValidation implements ValidationStrategy {
  validate(data: { email: string; password: string }): string | null {
    if (typeof data.password !== "string" || data.password.length < 8) {
      return "password length is must be greater than or equal to 8";
    }
    return null;
  }
}

export interface ExpenseValidationStrategy {
  validate(data: {
    title: string;
    amount: number;
    category: string;
  }): string | null;
}

export class NotEmptyFieldsExpenseValidation implements ExpenseValidationStrategy {
  validate(data: {
    title: string;
    amount: number;
    category: string;
  }): string | null {
    if (
      typeof data.title !== "string" ||
      typeof data.category !== "string" ||
      !data.title.trim() ||
      data.amount === undefined ||
      data.amount === null ||
      !data.category.trim()
    ) {
      return "All fields are required";
    }
    return null;
  }
}

export class InvalidAmountFieldsValidation implements ExpenseValidationStrategy {
  validate(data: {
    title: string;
    amount: number;
    category: string;
  }): string | null {
    if (
      typeof data.amount !== "number" ||
      !Number.isFinite(data.amount) ||
      data.amount <= 0
    ) {
      return "invalid amount, amount must be a number greater than 0";
    }
    return null;
  }
}

export class ShortTitleFieldsValidation implements ExpenseValidationStrategy {
  validate(data: {
    title: string;
    amount: number;
    category: string;
  }): string | null {
    if (typeof data.title !== "string" || data.title.trim().length < 3) {
      return "title field must be greater than or equal to 3 characters";
    }
    return null;
  }
}

export class ShortCategoryFieldsValidation implements ExpenseValidationStrategy {
  validate(data: {
    title: string;
    amount: number;
    category: string;
  }): string | null {
    if (typeof data.category !== "string" || data.category.trim().length < 3) {
      return "category field must be greater than or equal to 3 characters";
    }
    return null;
  }
}
