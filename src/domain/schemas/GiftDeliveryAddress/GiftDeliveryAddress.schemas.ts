import * as yup from 'yup';

export const GiftDeliveryAddressSchemas = yup.object().shape({
    name: yup
        .string()
        .required('Name is required')
        .max(50, 'Maximum 50 characters allowed for Name.'),
    address1: yup
        .string()
        .required('Address is required'),
    address2: yup
        .string()
        .required('Address is required')
        .max(60, 'Maximum 60 characters allowed for Address 1 & 2.'),
    city: yup
        .string()
        .required('City is required')
        .max(50, 'Maximum 50 characters allowed for City'),
    zipCode: yup
        .string()
        .required('Pincode is mandatory')
        .min(6, 'Please enter a valid Pincode'),
    state: yup.string().required('State is required'),
    mobile: yup
        .string()
        .required('Mobile Number is required')
        .matches(/^\d{10}$/, 'Mobile Number must be exactly 10 digits')
        .test(
            'not-repeating-digits',
            'Mobile Number cannot have all repeating digits',
            value => {
                if (!value) return false;
                return !/^(\d)\1{9}$/.test(value);
            },
        ),
    whatsapp: yup
        .string()
        .required('Whatsapp Number is required')
        .matches(/^\d{10}$/, 'Whatsapp Number must be exactly 10 digits')
        .test(
            'not-repeating-digits',
            'Whatsapp Number cannot have all repeating digits',
            value => {
                if (!value) return false;
                return !/^(\d)\1{9}$/.test(value);
            },
        ),
    email: yup
        .string()
        .required('Email is required')
        .matches(
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please enter a valid email address'
        ),
});