export interface I_GetDeliveryAddressDataGet {
    daa_dist_dlr_code: string;
    daa_name: string;
    daa_address_line_1: string;
    daa_address_line_2_landmark: string;
    daa_city: string;
    daa_state: string;
    daa_zip_code: string;
    daa_phone_no: string;
    daa_whatsapp_no: string;
    daa_email_id: string;
    created_user: string;
    created_date: string;
    active: string;
}

export class GetDeliveryAddressData {
    private readonly _daa_dist_dlr_code: string;
    private readonly _daa_name: string;
    private readonly _daa_address_line_1: string;
    private readonly _daa_address_line_2_landmark: string;
    private readonly _daa_city: string;
    private readonly _daa_state: string;
    private readonly _daa_zip_code: string;
    private readonly _daa_phone_no: string;
    private readonly _daa_whatsapp_no: string;
    private readonly _daa_email_id: string;
    private readonly _created_user: string;
    private readonly _created_date: string;
    private readonly _active: string;

    constructor(data: I_GetDeliveryAddressDataGet) {
        this._daa_dist_dlr_code = data.daa_dist_dlr_code;
        this._daa_name = data.daa_name;
        this._daa_address_line_1 = data.daa_address_line_1;
        this._daa_address_line_2_landmark = data.daa_address_line_2_landmark;
        this._daa_city = data.daa_city;
        this._daa_state = data.daa_state;
        this._daa_zip_code = data.daa_zip_code;
        this._daa_phone_no = data.daa_phone_no;
        this._daa_whatsapp_no = data.daa_whatsapp_no;
        this._daa_email_id = data.daa_email_id;
        this._created_user = data.created_user;
        this._created_date = data.created_date;
        this._active = data.active;
    }

    public get DistDlrCode(): string {
        return this._daa_dist_dlr_code;
    }

    public get Name(): string {
        return this._daa_name;
    }

    public get AddressLine1(): string {
        return this._daa_address_line_1;
    }

    public get AddressLine2Landmark(): string {
        return this._daa_address_line_2_landmark;
    }

    public get City(): string {
        return this._daa_city;
    }

    public get State(): string {
        return this._daa_state;
    }

    public get ZipCode(): string {
        return this._daa_zip_code;
    }

    public get PhoneNo(): string {
        return this._daa_phone_no;
    }

    public get WhatsappNo(): string {
        return this._daa_whatsapp_no;
    }

    public get EmailId(): string {
        return this._daa_email_id;
    }

    public get CreatedUser(): string {
        return this._created_user;
    }

    public get CreatedDate(): string {
        return this._created_date;
    }

    public get Active(): string {
        return this._active;
    }
}