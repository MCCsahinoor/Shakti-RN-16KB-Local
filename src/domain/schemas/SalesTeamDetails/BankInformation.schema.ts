import * as yup from 'yup';

export const BankInformationSchema = yup.object().shape({
  ifscCode: yup.string().required('IFSC Code is required'),
  bankName: yup.string().required('Bank Name is required'),
  branchName: yup.string().required('Branch Name is required'),
  accountNo: yup.string().required('Account No is required'),

  confirmAccountNo: yup
    .string()
    .oneOf([yup.ref('accountNo')], 'Account numbers must match')
    .required('Please Confirm the Account No '),
  accountType: yup.string().required('Enter the Account Type'),

  image: yup
    .string()
    .required('Image is required')
    .test('fileSize', 'Image size should not exceed 3 MB', value => {
      if (!value) return false;

      const base64Str = value;
      const sizeInBytes = (base64Str.length * 3) / 4;
      return sizeInBytes <= 3 * 1024 * 1024;
    }),
});
