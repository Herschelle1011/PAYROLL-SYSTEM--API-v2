import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import type { Response } from 'express';


@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}




  async signIn(loginDto: LoginDto, res: Response) {
    const { email, password } = loginDto;

    const user = await this.usersService.findOneByNameOrEmail(email);

    if (!user || user.password !== password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, email: user.email };
  const accessToken = this.jwtService.sign(payload, { expiresIn: '5m' });


if (!user.password) {
  throw new UnauthorizedException(
    "Account not activated. Contact admin."
  );
}
    // ✅ THIS IS THE MISSING PIECE
    res.cookie('access_token', accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false, // true only for HTTPS
      maxAge: 5 * 60 * 1000 // ✅ 5 minutes (milliseconds)
    });

    return {
      message: 'Login successful',
    };
  }
}
