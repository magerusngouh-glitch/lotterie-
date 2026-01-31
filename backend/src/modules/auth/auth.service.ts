import { Injectable } from '@nestjs/common';
import { RequestOtpDto } from './dto/request-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';

@Injectable()
export class AuthService {
  requestOtp(payload: RequestOtpDto) {
    return {
      status: 'pending',
      phone: payload.phone,
      message: 'OTP envoyé',
    };
  }

  verifyOtp(payload: VerifyOtpDto) {
    return {
      status: 'verified',
      phone: payload.phone,
      token: 'jwt-placeholder',
      message: 'OTP validé',
    };
  }
}
