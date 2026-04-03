import LocalStorageHelper from "../../adopter/localStorage/LocalStorageHelper";

interface IHours24CheckRepository {
    setApiCallTime(): boolean;
    shouldCallApi(): boolean;
    clearApiCallTime(): boolean;
}

export const HOURS_24_KEYS = {
    DailyInvoiceMail: 'Hours24Check',
    VirtualIDModal: 'VirtualIDModal24Check',
} as const;

export class Hours24CheckRepository implements IHours24CheckRepository {
    private readonly storageKey: string;

    constructor(key: string = HOURS_24_KEYS.DailyInvoiceMail) {
        this.storageKey = key;
    }

    setApiCallTime(): boolean {
        try {
            LocalStorageHelper.set(this.storageKey, Date.now().toString());
            return true;
        } catch {
            return false;
        }
    }

    shouldCallApi(): boolean {
        try {
            const lastCall = LocalStorageHelper.get(this.storageKey, 'string');
            if (!lastCall) return true;

            const lastTime = parseInt(lastCall as string, 10);
            const now = Date.now();

            const hoursPassed = (now - lastTime) / (1000 * 60 * 60);
            return hoursPassed >= 24;
        } catch {
            return false;
        } 
    }

    clearApiCallTime(): boolean {
        try {
            LocalStorageHelper.remove(this.storageKey);
            return true;
        } catch {
            return false;
        }
    }

}