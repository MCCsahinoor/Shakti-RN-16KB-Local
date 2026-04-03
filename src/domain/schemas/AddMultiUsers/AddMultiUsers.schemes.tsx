import * as yup from 'yup';

export const AddMultiUsersSchemas = yup.object().shape({
    Req_Name: yup
        .string()
        .required('Name is required')
        .max(50, 'Maximum 50 characters allowed for Name.'),
    Mobile_No: yup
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
    Req_Email: yup
        .string()
        .required('Email is required')
        .matches(
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please enter a valid email address'
        ),
    Req_Full_Limited_Access: yup
        .string()
        .required('Access is required')
});