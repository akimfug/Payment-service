import { Body, Controller, Post, Req, Res } from '@nestjs/common'
import { AuthService } from './auth.service'
import { LoginRequest, RegisterRequest, AuthResponse } from './dto'
import { Response, Request } from 'express'
import { ApiConflictResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
	public constructor(private readonly authService: AuthService) {}

	@ApiOperation({
		 summary: 'Register a new user',
		 description: 'Creates a new user and Returns the access token and sets a refresh token in an HttpOnly cookie',
	 })
	@ApiOkResponse({
		type: AuthResponse,
	})
	@ApiConflictResponse({ description: 'User already exists' })
	@Post('register')
	public async register(
		@Res({ passthrough: true }) res: Response,
		@Body() dto: RegisterRequest
	) {
		return this.authService.register(res, dto)
	}

	@ApiOperation({
		 summary: 'Login an existing user',
		 description: 'Authenticates user and Returns the access token and sets a refresh token in an HttpOnly cookie'
	})
	@ApiOkResponse({
		type: AuthResponse,
	})
	@Post('login')
	public async login(
		@Res({ passthrough: true }) res: Response,
		@Body() dto: LoginRequest
	) {
		return this.authService.login(res, dto)
	}

	@ApiOperation({
		 summary: 'Refresh access token',
		 description: 'Refreshes the access token using the refresh token stored in an HttpOnly cookie'
	 })
	@ApiOkResponse({
		type: AuthResponse,
	})
	@Post('refresh')
	public async refresh(
		@Res({ passthrough: true }) res: Response,
		@Req() req: Request
	) {
		return this.authService.refreshToken(req, res)
	}

	@ApiOperation({
		 summary: 'Logout user',
		 description: 'Logs out the user by clearing the refresh token cookie'
	})
	@Post('logout')
	public logout(
		@Res({ passthrough: true }) res: Response
	) {
		return this.authService.logout(res)
	}
}