import * as yup from 'yup';

export const DailyInvoiceMailSchema = yup.object().shape({


    mail_id: yup
        .string()
        .required('Email address is required')
        .matches(
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            'Please enter a valid email address'
        ),

    confirm_mail_id: yup
        .string()
        .required('Please confirm the email address')
        .oneOf([yup.ref('mail_id')], 'New Email Id and Confirm Email id is not matching'),


});
