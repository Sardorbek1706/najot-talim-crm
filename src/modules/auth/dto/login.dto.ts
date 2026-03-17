import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: "sardorbektursunboyev06@gmail.com"})
  @ApiProperty()
  @IsEmail()
  email: string

  @ApiProperty({ example: "salom33"})
  @IsString()
  password: string
}
