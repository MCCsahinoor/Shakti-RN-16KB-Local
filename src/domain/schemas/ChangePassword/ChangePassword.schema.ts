import * as yup from 'yup';

export const ChangePasswordSchema = yup.object().shape({
   oldPassword: yup.string().required('Old password  is required'),
   newPassword: yup.string().required('Password is required'),
  // confirmPassword: yup.string().required('Please confirm the password'),
  // confirmPassword:yup.string().oneOf([yup.ref("newPassword")]).required('Password should be match')
   confirmPassword: yup
    .string()
    .required('Confirm password is required')
    .oneOf([yup.ref("newPassword")], 'Passwords should match'),
 
});