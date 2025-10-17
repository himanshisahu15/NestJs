import { IsEmail, IsString, Min, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Himanshi', description: 'User name' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'himanshi@example.com', description: 'Unique email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'mypassword123', description: 'Password (min 6 chars)' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'user', description: 'User role (user/admin)' })
  @IsString()
  role?: string;

  @ApiProperty({ example: 22, description: 'User age' })
  @Min(1)
  age?: number;
}
