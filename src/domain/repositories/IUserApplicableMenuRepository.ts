export interface IUserApplicable {
  UserId: string,
}

export interface IUserApplicableMenuRepository {
  getUserApplicableMenu(credentials: IUserApplicable): Promise<any>;
  storeUserApplicableMenu(userToken: string): boolean;
  getStoredUserApplicableMenu(): string | null;
}
