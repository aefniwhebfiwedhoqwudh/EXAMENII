import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt'; 
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { CreateAuthDto } from './dto/create-auth.dto';
import {  BadRequestException } from '@nestjs/common';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
    private readonly jwtService: JwtService, 
  ) {}

  
  async register(dto: CreateAuthDto) {
    try {
      
      const hash = bcrypt.hashSync(dto.password, 10);

      const nuevoUsuario = this.repo.create({
        nombre: dto.nombre,
        username: dto.username,
        password: hash,
      });

      await this.repo.save(nuevoUsuario);

      
      delete (nuevoUsuario as any).password;
      return nuevoUsuario;

    } catch (error) {
      
      throw new BadRequestException('No se pudo crear el usuario o ya existe');
    }
  }
  async login(dto: any) {
    const { username, password } = dto;

    
    const usuario = await this.repo.findOne({ 
      where: { username },
      select: ['id', 'username', 'password', 'role'] 
    });

    
    if (!usuario) {
      throw new UnauthorizedException('Credenciales no válidas (username)');
    }
    const isPasswordValid = bcrypt.compareSync(password, usuario.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales no válidas (password)');
    }

    const payload = { 
      id: usuario.id, 
      username: usuario.username, 
      role: usuario.role 
    };
    return {
      user: {
        username: usuario.username,
        role: usuario.role
      },
      token: this.jwtService.sign(payload) 
    };
  }
}