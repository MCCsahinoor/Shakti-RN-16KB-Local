import { I_ChangePassword_Request, IChangePasswordRepository } from "../../../domain/repositories/IChangePasswordRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";




export class changePasswordRepository implements IChangePasswordRepository {

  private readonly privateHttp: PrivateHTTP;
  constructor() {
    this.privateHttp = new PrivateHTTP();
 }


  async getChangePassword(passworddata: I_ChangePassword_Request ): Promise<any> {
     const res = await this.privateHttp.get<any>(
       ALL_ENDPOINTS.ChangePassword,
       { params:passworddata },
     );
  
    console.log("this is stock  password change--->", res);
     return {

        //  NoOfRecord: res.data?.NoOfRecord || 0,
          Msg: res.data?.Msg?.en,
          isValideUser: res.data?.UserValid?.ValidUserYN,
          NoOfRecord:res.data?.NoOfRecord,
     
     };
 
   }

}