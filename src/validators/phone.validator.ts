import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';

@ValidatorConstraint({ name: 'isValidPhone', async: false })
export class IsValidPhoneConstraint implements ValidatorConstraintInterface {
  validate(phoneNumber: string, args: ValidationArguments) {
    const phone = parsePhoneNumberFromString(phoneNumber);
    return phone ? phone.isValid() : false;
  }

  defaultMessage(args: ValidationArguments) {
    return 'Phone number is invalid. Use international format e.g. +998901234567';
  }
}