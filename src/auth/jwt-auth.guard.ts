import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

//when user try to getalluser using token  jwtauthguard trigger jwtstrategy to takon validation
