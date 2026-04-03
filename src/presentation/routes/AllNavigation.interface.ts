import {COMMON_APP_ROUTE_NAME} from './CommonAppRoutes';

export interface I_ROUTE_DATA {
  name: COMMON_APP_ROUTE_NAME;
  component: any;
}
export const NAVIAGTE_ROUTE = {...COMMON_APP_ROUTE_NAME};
export type NAVIAGTE_ROUTE = typeof NAVIAGTE_ROUTE;
