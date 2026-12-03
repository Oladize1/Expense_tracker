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
    if (!data.title.trim() || !data.amount || !data.category.trim()) {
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
    if (data.amount < 1 || typeof data.amount === "string") {
      return "invalid amount, amount must be a number and greater than 1";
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
    if (data.title.trim().length < 3) {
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
    if (data.category.trim().length < 3) {
      return "category field must be greater than or equal to 3 characters";
    }
    return null;
  }
}