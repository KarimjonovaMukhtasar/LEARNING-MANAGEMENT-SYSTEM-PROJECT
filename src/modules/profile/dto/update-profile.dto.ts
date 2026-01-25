import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsPhoneNumber, IsString } from "class-validator";
import { Transform } from "class-transformer";

export class UpdateProfileDto {
  @ApiProperty({ type: "string", required: false, example: "Ali Valiyev" })
  @IsOptional()
  @IsString()
  @Transform(({ value }) => (value === "" ? undefined : value))
  fullName: string;

  @ApiProperty({ type: "string", required: false, example: "+998901234567" })
  @IsOptional()
  @IsPhoneNumber('UZ')
  @Transform(({ value }) => (value === "" ? undefined : value))
  phone: string;

  @ApiProperty({ type: "string", required: false, example: "password123" })
  @IsOptional()
  @IsString()
  @Transform(({ value }) => (value === "" ? undefined : value))
  password: string;

  @ApiProperty({
    type: "string",
    required: false,
    format: "binary",
    example: "my_photo.jpeg"
  })
  @IsOptional()
  image: any;
}