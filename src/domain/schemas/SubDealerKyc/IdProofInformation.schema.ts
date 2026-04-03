import * as yup from 'yup';

export const IdProofInformationSchema: Record<string, yup.ObjectSchema<any>> = {
  aadhar: yup.object().shape({
    aadharCard: yup
      .string()
      .required('Aadhar is required')
    ,
  }),
  pan: yup.object().shape({
    panCard: yup
      .string()
      .required('PAN is required')
      .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN number'),
  }),
  voter_card: yup.object().shape({
    voterCard: yup
      .string()
      .required('Voter ID is required')
      .min(10, 'Minimum 10 characters'),
  }),
  passport: yup.object().shape({
    passport: yup
      .string()
      .required('Passport is required')
      .min(8, 'Minimum 8 characters'),
  }),
  driving_license: yup.object().shape({
    drivingLicense: yup
      .string()
      .required('License is required')
      .min(10, 'Minimum 10 characters'),
  }),
};
