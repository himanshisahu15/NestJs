import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy';
import { JwtStrategy } from './jwt.strategy';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { CustomThrottlerGuard } from './rate.throttler';

@Module({
  imports: [
    UserModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secret123',
      signOptions: { expiresIn: '1h' },
    }),

        ThrottlerModule.forRoot([{
          ttl:60,
          limit:2
        }])
  ],
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy, JwtStrategy,{
    provide:APP_GUARD,
    useClass:CustomThrottlerGuard
  }],
  exports: [AuthService],
})
export class AuthModule {}

// Login & Token generation (AuthController / AuthService)

// LocalStrategy (verifies username/password)

// JwtStrategy (verifies JWT token in protected routes)

// Integration with Passport and JwtModule for authentication flow
//passport is a nodejs library for authentication using passport module we can build strategies like localstrategy and jwtstrategy
