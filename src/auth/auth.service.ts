import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { User } from '../user/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<User> {
    const user = await this.userService.findByEmail(email);
    if (user && (await bcrypt.compare(pass, user.password))) return user;
    throw new UnauthorizedException('Invalid credentials');
  }

  login(user: User) {
    const payload = { sub: user.id, email: user.email,role:user.role };
    return { access_token: this.jwtService.sign(payload, { expiresIn: '1h' }) };
  }

  async register(data: Partial<User>) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const hashed = await bcrypt.hash(data.password, 10);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    return this.userService.create({ ...data, password: hashed });
  }
}
