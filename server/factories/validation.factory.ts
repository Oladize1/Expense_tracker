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
}
