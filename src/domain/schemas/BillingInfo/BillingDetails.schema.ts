import * as yup from 'yup';
import {IBillingDetailsFormData} from '../../repositories/IBillingInfoRepository';

export const BillingDetailsSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  address: yup.string().required('Address is required'),
  city: yup
    .string()
    .required('City is required')
    .matches(
      /^[^#,-\/!$%&()*+.:;?@\[\]^_`{|}~"<=>'\\]*$/,
      'Special characters prohibited in City',
    ),
  pin: yup
    .string()
    .required('Pincode is required')
    .matches(/^[0-9]{6}$/, 'Invalid Pincode'),
  tel: yup
    .string()
    .required('Phone number is required')
    .matches(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  email: yup
    .string()
    .required('Email is required')
    .email('Invalid email format'),
  state: yup.string().required('State is required'),
  gstin_yn: yup.string().required('GST Registered is required'),
  gstin: yup.string().when('gstin_yn', {
    is: 'Y',
    then: schema =>
      schema
        .required('GSTIN is required')
        .matches(
          /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
          'Invalid GSTIN',
        ),
    otherwise: schema => schema.notRequired(),
  }),
}) as yup.ObjectSchema<IBillingDetailsFormData>;
