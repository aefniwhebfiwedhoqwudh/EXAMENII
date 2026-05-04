import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ 
    description: 'Nombre completo del usuario', 
    example: 'Alejandro Ramirez' 
  })
  nombre!: string;

  @ApiProperty({ 
    description: 'Nombre de usuario para el login', 
    example: 'alejandro_ai' 
  })
  username!: string;

  @ApiProperty({ 
    description: 'Contraseña segura', 
    example: 'Admin1234' 
  })
  password!: string;

  @ApiProperty({ 
    description: 'Rol asignado (ADMIN o USER)', 
    example: 'USER',
    required: false 
  })
  role?: string;
}