import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator"

export class LoginRequest {
    @ApiProperty({
            example: 'Johndoe123@example.com',
            description: 'Email of the user',
    })	
    @IsEmail()
    @IsNotEmpty()
    public email: string

    @ApiProperty({
            example: 'strongPassword123',
            description: 'Password of the user, minimum length is 6 characters',
    })
    @IsNotEmpty()
    @IsString()
    @MinLength(6)
    public password: string
}