export enum VerificationTypes {
  REGISTER = 'register',
  RESET_PASSWORD = 'reset_password',
  EDIT_PHONE = 'edit_phone',
}

export interface CheckOtp {
  type: VerificationTypes;
  phone: string
  otp: string
}

export interface OtpData {
  type: VerificationTypes
  phone: string
  otp: string
  timestamp: number
}