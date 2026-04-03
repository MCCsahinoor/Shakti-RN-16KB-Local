import { IAuthRepository, LoginCredentials, LoginResponse } from '../../repositories/IAuthRepository';

export class RegisterUseCase {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(credentials: LoginCredentials): Promise<LoginResponse> {
    return await this.authRepository.userRegistration(credentials);
  }
} 