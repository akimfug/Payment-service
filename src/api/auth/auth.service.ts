import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common'
import { PrismaService } from '../../infra/prisma/prisma.service'
import { LoginRequest, RegisterRequest } from './dto'
import { hash, verify } from 'argon2'
import { JwtPayload } from './interfaces'
import { User } from '@prisma/client'
import { JwtService } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config'
import { StringValue } from 'src/common/utils'
import { ms } from 'src/common/utils'
import { isDev } from 'src/common/utils/is-dev.util'
import { Response, Request } from 'express'

@Injectable()
export class AuthService {
	private readonly jwtAccessTokenTtl: StringValue;
	private readonly jwtRefreshTokenTtl: StringValue;
	private readonly cookiesDomain: string;
	public constructor(
		private readonly prisma: PrismaService,
		private readonly configService: ConfigService,
		private readonly jwtService: JwtService
	) {
		this.jwtAccessTokenTtl = this.configService.getOrThrow<StringValue>('JWT_ACCESS_TOKEN_TTL');
		this.jwtRefreshTokenTtl = this.configService.getOrThrow<StringValue>('JWT_REFRESH_TOKEN_TTL');
		this.cookiesDomain = this.configService.getOrThrow<string>('COOKIES_DOMAIN');
	}

	public async register (res: Response, registerDto: RegisterRequest) {
		const { name, email, password } = registerDto

		const exists = await this.prisma.user.findUnique({
			where: { email }
		})

		if (exists) {
			throw new ConflictException('User already exists')
		}

		const hashedPassword = await hash(password)

		const user = await this.prisma.user.create({
			data: {
				name,
				email,
				password: hashedPassword
			}
		})

		return this.auth(res, user)
	}

	public async login (res: Response, loginDto: LoginRequest) {
		const { email, password } = loginDto

		const user = await this.prisma.user.findUnique({
			where: { email }
		})

		if (!user) 
			throw new NotFoundException('Не верная почта или пароль')

		const isValidPassword = await verify(user.password, password)

		if (!isValidPassword) 
			throw new NotFoundException('Не верная почта или пароль')

		return this.auth(res, user)
	}

	public logout (res: Response) {
		this.setCookie(res, '', new Date(0))
	}

	private async auth (res: Response, user: User) {
		const { accessToken, refreshToken, refreshTokenExpires } = await this.generateTokens(user)
		this.setCookie(res, refreshToken, refreshTokenExpires)
		
		return { accessToken }
	}

	private async generateTokens(user: User){
		const payload: JwtPayload = {
			id: user.id,
		}

		const refreshTokenExpires = new Date(
			Date.now() + ms(this.jwtRefreshTokenTtl)
		)

		const accessToken = await this.jwtService.signAsync(payload, {
			expiresIn: this.jwtAccessTokenTtl,
		})

		const refreshToken = await this.jwtService.signAsync(payload, {
			expiresIn: this.jwtRefreshTokenTtl,
		})

		return { accessToken, refreshToken, refreshTokenExpires}
	}

	public async refreshToken (req: Request, res: Response) {
		if (!req || !req.cookies) {
			throw new UnauthorizedException('Refresh token not found')
		}

		const { refreshToken } = req.cookies

		const payload: JwtPayload = await this.jwtService.verifyAsync(refreshToken)

		const user = await this.prisma.user.findUnique({
			where: { id: payload.id },
		})

		if (user) return this.auth(res, user)
	}

	private setCookie (res: Response, value: string, expires: Date) {
		res.cookie('refreshToken', value, {
			domain: this.cookiesDomain,
			httpOnly: true,
			expires,
			sameSite: 'lax',
			secure: !isDev(this.configService)
		})
	}
}
