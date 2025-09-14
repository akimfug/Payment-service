import { ApiProperty } from "@nestjs/swagger"
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator"

export class RegisterRequest {
	@ApiProperty({
		example: 'John Doe',
		description: 'Name of the user',
	})
	@IsString()
	@IsNotEmpty()
	public name: string
	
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
