import {
  NotEmptyFieldsValidation,
  InvalidEmailFieldValidation,
  InvalidPasswordFieldValidation,
  ValidationStrategy,
  ExpenseValidationStrategy,
  NotEmptyFieldsExpenseValidation,
  InvalidAmountFieldsValidation,
  ShortCategoryFieldsValidation,
  ShortTitleFieldsValidation,
} from "../strategies/validation";

export class ValidationFactory {
  static getAllValidators(): ValidationStrategy[] {
    return [
      new NotEmptyFieldsValidation(),
      new InvalidEmailFieldValidation(),
      new InvalidPasswordFieldValidation(),
    ];
  }

  static validate(data: { email: string; password: string }): string | null {
    for (const validator of this.getAllValidators()) {
      const error = validator.validate(data);
      if (error) return error;
    }
    return null;
  }
}

export class ExpenseValidationFactory {
  static getAllValidators(): ExpenseValidationStrategy[] {
    return [
      new NotEmptyFieldsExpenseValidation(),
      new InvalidAmountFieldsValidation(),
      new ShortCategoryFieldsValidation(),
      new ShortTitleFieldsValidation(),
    ];
  }

  static validate(data: {
    title: string;
    amount: number;
    category: string;
  }): string | null {
    for (const validator of this.getAllValidators()) {
      const error = validator.validate(data);
      if (error) return error;
    }
    return null;
  }

  static validatePartial(data: {
    title?: string;
    amount?: number;
    category?: string;
  }): string | null {
    const hasTitle = data.title !== undefined;
    const hasAmount = data.amount !== undefined;
    const hasCategory = data.category !== undefined;

    if (!hasTitle && !hasAmount && !hasCategory) {
      return "At least one field must be provided for update";
    }

    if (hasTitle) {
      if (typeof data.title !== "string" || data.title.trim().length < 3) {
        return "title field must be greater than or equal to 3 characters";
      }
    }

    if (hasAmount) {
      if (
        typeof data.amount !== "number" ||
        !Number.isFinite(data.amount) ||
        data.amount <= 0
      ) {
        return "invalid amount, amount must be a number greater than 0";
      }
    }

    if (hasCategory) {
      if (
        typeof data.category !== "string" ||
        data.category.trim().length < 3
      ) {
        return "category field must be greater than or equal to 3 characters";
      }
    }

    return null;
  }
}
