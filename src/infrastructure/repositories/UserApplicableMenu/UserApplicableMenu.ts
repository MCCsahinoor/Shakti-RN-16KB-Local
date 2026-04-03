import {UserApplicableMenuDetails} from '../../../domain/entities/UserApplicableMenu/UserApplicableMenuDetails';
import {
  IUserApplicable,
  IUserApplicableMenuRepository,
} from '../../../domain/repositories/IUserApplicableMenuRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import LocalStorageHelper from '../../adopter/localStorage/LocalStorageHelper';
import {I_UserApplicableMenu} from './UserApplicableMenu.interface';

export class UserApplicableMenu implements IUserApplicableMenuRepository {
  private readonly privateHttp: PrivateHTTP;
  private readonly userApplicableMenuKey: string = 'ApplicableMenu';

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: false});
  }

  async getUserApplicableMenu(credentials: IUserApplicable): Promise<any> {
    const response = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetUserApplicableMenuShaktiAppV1,
      {params: credentials},
    );
    // return response.data;
    console.log('response.data ===> ', response.data);
    return {
      userMenu:
        response.data &&
        response.data.map((eachResTen: I_UserApplicableMenu) => {
          return new UserApplicableMenuDetails(eachResTen);
        }),
    };
  }

  // STORE USER APPLICABLE MENU
  storeUserApplicableMenu(token: string) {
    try {
      LocalStorageHelper.set(this.userApplicableMenuKey, token);
      return true;
    } catch {
      return false;
    }
  }

  // GET USER APPLICABLE MENU
  getStoredUserApplicableMenu(): string | null {
    return LocalStorageHelper.get<string>(
      this.userApplicableMenuKey,
      'object',
    ) as string;
  }
}
