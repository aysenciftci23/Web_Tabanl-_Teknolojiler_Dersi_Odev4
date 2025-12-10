// src/profiles/dto/create_profile.dto.ts
import { IsNotEmpty, Matches, MinLength, IsEmail, IsNumber, IsOptional, IsUrl, IsString } from 'class-validator';

export class CreateProfileDto {
    @IsNotEmpty({ message: 'Username is required' })
    username: string;

    @IsNotEmpty({ message: 'Email is required' })
    @IsEmail({}, { message: 'Email must be valid' })
    email: string;

    @IsNotEmpty({ message: 'Password is required' })
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @Matches(/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/, {
        message: 'Password must contain uppercase, lowercase, number and special character'
    })
    password: string;

    @IsNotEmpty({ message: 'Confirm password is required' })
    confirmPassword: string;

    @IsNotEmpty({ message: 'Profile Type is required' })
    @IsString({ message: 'Profile Type must be a string' }) // Artık string
    profileType: string; // profileTypeId yerine profileType

    @IsOptional()
    @IsUrl({}, { message: 'Photo must be a valid URL' })
    photo?: string;
}