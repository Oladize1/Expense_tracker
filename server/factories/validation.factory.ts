import {
  NotEmptyFieldsValidation,
  InvalidEmailFieldValidation,
  InvalidPasswordFieldValidation,
  ValidationStrategy,
} from "../strategies/validation";

export class ValidationFactory {
  static getAllValidators(): ValidationStrategy[] {
    return [
      new NotEmptyFieldsValidation(),
      new InvalidEmailFieldValidation(),
      new InvalidPasswordFieldValidation(),
    ];
  }

  static validate(data: {email: string, password: string}): string | null {
    for (const validator of this.getAllValidators()) {
        const error = validator.validate(data)
        if (error) return error
    }
    return null
  }
}
