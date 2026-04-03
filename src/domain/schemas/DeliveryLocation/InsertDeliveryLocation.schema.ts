import * as yup from 'yup';
import {IDeliveryLocationInsertFormData} from '../../repositories/IDeliveryLocationRepository';

export const DeliveryLocationInsertSchema = yup.object().shape({
  name: yup
    .string()
    .required('Name is Mandatory')
    .matches(
      /^[^#,-\/!$%&()*+.:;?@\[\]^_`{|}~"<=>'\\]*$/,
      'Special characters prohibited in Name',
    ),
  city: yup
    .string()
    .required('City is Mandatory')
    .matches(
      /^[^#,-\/!$%&()*+.:;?@\[\]^_`{|}~"<=>'\\]*$/,
      'Special characters prohibited in City',
    ),
  address1: yup
    .string()
    .required('Address Line1 is Mandatory')
    .matches(
      /^[^#,-\/!$%&()*+.:;?@\[\]^_`{|}~"<=>'\\]*$/,
      'Special characters prohibited in Address Line1',
    ),
  address2: yup
    .string()
    .matches(
      /^[^#,-\/!$%&()*+.:;?@\[\]^_`{|}~"<=>'\\]*$/,
      'Special characters prohibited in Address Line2',
    ),
  pin_code: yup
    .string()
    .required('Pin Code is Mandatory')
    .matches(/^[0-9]{6}$/, 'Invalid Pin Code'),
  selected_state_code: yup.string().required('State Selection is Mandatory'),
  panNotAvailable: yup.boolean(),
  pan: yup.string().when('panNotAvailable', {
    is: (val: boolean) => !val,
    then: schema =>
      schema
        .required('PAN No. is Mandatory')
        .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN No.'),
    otherwise: schema => schema.notRequired(),
  }),
  gstinUnregistered: yup.boolean(),
  gstin: yup.string().when('gstinUnregistered', {
    is: (val: boolean) => !val,
    then: schema =>
      schema
        .required('GSTIN No. is Mandatory')
        .matches(
          /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
          'Invalid GSTIN No.',
        ),
    otherwise: schema => schema.notRequired(),
  }),
  virtualOrgs: yup
    .array()
    .of(
      yup.object().shape({
        vo_org_code: yup.string(),
        org_name: yup.string(),
        isChecked: yup.boolean(),
      }),
    )
    .test(
      'at-least-one-checked',
      'Please check atleast one Virtual Org.',
      function (value) {
        if (!value || value.length === 0) return false;
        const hasChecked = value.some(org => org.isChecked);
        return hasChecked;
      },
    ),
}) as yup.ObjectSchema<IDeliveryLocationInsertFormData>;
