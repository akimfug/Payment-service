import { ConfigService } from "@nestjs/config";
import { JwtModuleOptions } from "@nestjs/jwt";

export function getJwtConfig(ConfigService: ConfigService): JwtModuleOptions {
    return {
        secret: ConfigService.getOrThrow<string>('JWT_SECRET'),
        signOptions: { 
            algorithm: 'HS256',
        },
        verifyOptions: {
            algorithms: ['HS256']
        }
    };
}