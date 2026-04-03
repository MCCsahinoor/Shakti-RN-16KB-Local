export interface IDeviceDetailsProps {
    udr_user_id: string;
    udr_uuid: string;
    udr_model: string;
    udr_cordova: string;
    udr_platform: string;
    udr_version: string;
    udr_name: string;
    udr_registration_status: string;
    usr_user_name: string;
    listUserDeviceRegistrationModel: null;
}


export class DeviceDetails {
    private readonly _user_id: string;
    private readonly _uuid: string;
    private readonly _model: string;
    private readonly _cordova: string;
    private readonly _platform: string;
    private readonly _version: string;
    private readonly _device_name: string;
    private readonly _registration_status: any;
    private readonly _user_name: string;
    private readonly _listUserDeviceRegistrationModel: any;

    constructor(props: IDeviceDetailsProps) {
        this._user_id = props.udr_user_id;
        this._uuid = props.udr_uuid;
        this._model = props.udr_model;
        this._cordova = props.udr_cordova;
        this._platform = props.udr_platform;
        this._version = props.udr_version;
        this._device_name = props.udr_name;
        this._registration_status = props.udr_registration_status.toLowerCase();
        this._listUserDeviceRegistrationModel = props.listUserDeviceRegistrationModel;
        this._user_name = props.usr_user_name;
    }

    public get userId(): string {
        return this._user_id;
    }

    public get deviceUUID(): string {
        return this._uuid;
    }

    public get deviceModel(): string {
        return this._model;
    }

    public get deviceCordova(): string {
        return this._cordova;
    }

    public get devicePlatform(): string {
        return this._platform;
    }

    public get deviceVersion(): string {
        return this._version;
    }

    public get deviceName(): string {
        return this._device_name;
    }

    public get deviceRegistrationStatus(): any {
        return this._registration_status;
    }

    public get userName(): string {
        return this._user_name;
    }

    public get listUserDeviceRegistrationModel(): any {
        return this._listUserDeviceRegistrationModel;
    }

}