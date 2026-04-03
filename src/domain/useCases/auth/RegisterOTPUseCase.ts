import { IAuthRepository, UserRegisterOTPValidate, UserRegisterOTPValidateResponse } from '../../repositories/IAuthRepository';

export class RegisterOTPUseCase {
  constructor(private readonly authRepository: IAuthRepository) { }

  async execute(credentials: UserRegisterOTPValidate): Promise<UserRegisterOTPValidateResponse> {
    return await this.authRepository.userOTPValidation(credentials);
  }
} 