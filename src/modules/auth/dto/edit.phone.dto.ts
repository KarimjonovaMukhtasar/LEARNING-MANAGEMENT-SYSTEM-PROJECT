import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsPhoneNumber, IsString } from "class-validator";
import { VerificationTypes } from "src/common/types/verification.types.dto";

export class EditPhoneDto{
   @ApiProperty({
        enum: VerificationTypes,
        example: VerificationTypes.EDIT_PHONE,
        description: 'Verification type',
      })
      @IsEnum(VerificationTypes)
      type: VerificationTypes;

    @ApiProperty({
        type: 'string',
        required: true,
        example: 'password',
      })
      @IsPhoneNumber()
      @IsNotEmpty()
      phone: string;
    
      @ApiProperty({
        type: 'string',
        required: true,
        example: '678907',
      })
      @IsString()
      @IsNotEmpty()
      otp: string;
}