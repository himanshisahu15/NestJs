import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { AuthService } from './auth.service';
@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({ usernameField: 'email' });
  }
  validate(email: string, password: string) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return this.authService.validateUser(email, password);
  }
}
//LocalStrategy → strategy to validate email/password login.check wherther the credentials are crrect ot not without this you need to manually check
