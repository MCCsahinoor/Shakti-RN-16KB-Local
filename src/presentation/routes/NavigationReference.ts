import { StackActions, StackActionType } from '@react-navigation/native';  
import "../../../../global.css";
let navigator: { dispatch: (arg0: StackActionType) => void; };

export function setTopLevelNavigator(navigatorRef: any) {
  navigator = navigatorRef;
}

export function navigate(name: any) {  
    // CLEAR ALL LOCALSTORAGE
    // CLEAR ALL REDUX STORE
    // REDIRECT TO LOGIN
  navigator.dispatch(
    StackActions.replace(name)
  );
}