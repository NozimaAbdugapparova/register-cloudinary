import { IsString, IsEmail, IsNumber, Validate } from 'class-validator';
import { IsValidPhoneConstraint } from 'src/validators/phone.validator';


export class CreateUserDto {
    @IsString()
    fullname: string

    @Validate(IsValidPhoneConstraint)
    phoneNumber: string

    @IsNumber()
    age: number

    @IsEmail()
    email: string

    @IsString()
    password: string
}