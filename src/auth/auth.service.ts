import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import jwt, { SignOptions } from 'jsonwebtoken';
import { UsersService } from '../users/user.service';
import { User } from '../entities/user.entity';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async register(data: Partial<User>) {
    if (!data.email || !data.password) {
      throw new BadRequestException('Email and password are required')
    }

    const exists = await this.usersService.findByEmail(data.email);
    if (exists) throw new UnauthorizedException('Email already exists')

    const hashed = await bcrypt.hash(data.password, 10)
    const user = await this.usersService.create({ ...data, password: hashed })

    return { id: user.id, email: user.email, name: user.name }
  }

  async login(email: string, password: string) {
    if (!email || !password) {
      throw new BadRequestException('Email and password are required')
    }

    const user = await this.usersService.findByEmail(email)
    if (!user) throw new UnauthorizedException('Invalid credentials')

    const ok = await bcrypt.compare(password, user.password)
    if (!ok) throw new UnauthorizedException('Invalid credentials')

    const payload = { sub: user.id, email: user.email }
    const secret: string = process.env.JWT_SECRET || 'secret'

 
    const options: jwt.SignOptions = { expiresIn: '7d' }
    const token = jwt.sign(payload, secret, options)

    return { access_token: token, user: { id: user.id, email: user.email, name: user.name } }
  }
}
