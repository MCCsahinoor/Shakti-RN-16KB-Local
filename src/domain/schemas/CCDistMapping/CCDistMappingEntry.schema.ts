import * as yup from 'yup';

export const CCDistMappingEntrySchema = yup.object().shape({
  depot: yup.string().required('Depot is required'),
  name: yup.string().required('Name is required'),
  address1: yup.string().required('Address 1 is required'),
  address2: yup.string(),
  pin: yup
    .string()
    .required('Pincode is required')
    .matches(/^\d{6}$/, 'Pincode must be 6 digits'),
  contactPerson: yup.string().required('Contact Person is required'),
  tel: yup
    .string()
    .required('Phone No is required')
    .matches(/^\d{10}$/, 'Phone No must be 10 digits'),
  email: yup.string().required('Email is required').email('Invalid email'),
  state: yup.string().required('State is required'),
  gstin_yn: yup.string().required('GST Registered is required'),
  gstin: yup.string().when('gstin_yn', {
    is: 'Y',
    then: schema =>
      schema
        .required('GSTIN is required')
        .length(15, 'GSTIN must be 15 characters')
        .transform(value => value ?? ''),
    otherwise: schema =>
      schema
        .notRequired()
        .default('')
        .transform(value => value ?? ''),
  }),
  location: yup.string().required('Location is required'),
  panNo: yup.string().required('PAN No. is required'),
});
