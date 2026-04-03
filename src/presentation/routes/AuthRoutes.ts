import {I_ROUTE_DATA} from './AllNavigation.interface';
import {COMMON_APP_ROUTE_NAME} from './CommonAppRoutes';
import SplashScreen from '../screen/SplashScreen/SplashScreen';
import UserLogin from '../screen/Auth/Login/login';
import UserRegistration from '../screen/Auth/Registration/registration';
import Advertisement from '../screen/Advertisement/advertisement';

export const AUTH_ROUTES: I_ROUTE_DATA[] = [
  {
    name: COMMON_APP_ROUTE_NAME.SplashScreen,
    component: SplashScreen,
  },
  {
    name: COMMON_APP_ROUTE_NAME.UserLogin,
    component: UserLogin,
  },
  {
    name: COMMON_APP_ROUTE_NAME.UserRegistration,
    component: UserRegistration,
  },
  {
    name: COMMON_APP_ROUTE_NAME.Advertisement,
    component: Advertisement,
  },
];
