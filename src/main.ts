import { AppModule } from './app.module'
import { getCorsConfig, getSwaggerConfig } from './config'
import { Logger, ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { SwaggerModule } from '@nestjs/swagger'
import cookieParser from 'cookie-parser'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)

	const config = app.get(ConfigService)
	const logger = new Logger(AppModule.name)

	app.use(cookieParser(config.getOrThrow<string>('COOKIES_SECRET')))
	app.enableCors(getCorsConfig(config))
	app.useGlobalPipes(new ValidationPipe())

	const swaggerConfig = getSwaggerConfig()
	const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
	SwaggerModule.setup('/docs', app, swaggerDocument, {
		jsonDocumentUrl: '/openapi.json',
	});

	const port = config.getOrThrow<number>('HTTP_PORT')

	try {
		await app.listen(port)
		logger.debug(`Server started on port = ${port}`)
	} catch (e: unknown) {
		const error = e as Error
		logger.error(
			`Error starting server: ${error.message || 'Unknown error'}`,
			error.stack
		)
		process.exit(1)
	}
}

void bootstrap()
