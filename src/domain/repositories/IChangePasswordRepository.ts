
export interface I_ChangePassword_Request {
  UserId?: string;
  Password: string;
  ExistingPassword: string
}
  export interface IChangePasswordRepository {
     getChangePassword(data:I_ChangePassword_Request ): Promise<any>;

  }



