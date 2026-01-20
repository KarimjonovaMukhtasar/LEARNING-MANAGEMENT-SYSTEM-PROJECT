import { ApiProperty } from '@nestjs/swagger';
import { IsJWT, IsNotEmpty, IsString } from 'class-validator';
export class RefreshTokenDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
    description: 'JWT Refresh Token',
  })
  @IsString()
  @IsNotEmpty()
  @IsJWT()
  token: string;

  @ApiProperty({
    example: 'Chrome on Windows',
    description: 'User device identifier',
  })
  @IsString()
  @IsNotEmpty()
  deviceToken: string;
}
