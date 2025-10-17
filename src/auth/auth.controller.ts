import { Controller, Post, Body, Request, UseGuards, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './local-auth.guard';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Throttle } from '@nestjs/throttler';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User successfully registered' })
  register(@Body() dto: RegisterDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return this.authService.register(dto);
  }

  @Throttle({ default: { limit: 5, ttl: 30000 } }) // 5 requests per 30 seconds for this controller
  @UseGuards(LocalAuthGuard)
  @Post('login')
  @ApiOperation({ summary: 'Login user and get JWT' })
  @ApiResponse({ status: 200, description: 'JWT token returned' })
  login(@Body() dto: LoginDto, @Request() req) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return this.authService.login(req.user);
  }
}

//  @UseGuards(LocalAuthGuard)=it internally uses local strategy for validae email and password
//apiresponse,apioperatuion, are fro swagger
