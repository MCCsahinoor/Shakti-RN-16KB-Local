// export interface ACStatusModel {
//     RTLR_CODE: string;
//     RTLR_NAME: string;
//     SEQ: string;
//     dlr_depot_code: string;
//     dvs_type: string;
//     dvs_subtype: string;
//     dvs_cy: string;
//     listChildACStatusModel: null;
// }

// export class ACStatusGroupEntity {
//     private readonly groupedData: Record<string, ACStatusModel[]>;

//     constructor(data: ACStatusModel[]) {
//         this.groupedData = this.groupBy(data, "RTLR_CODE");
//         console.log(this.groupedData);
//     }

//     private groupBy(data: ACStatusModel[], property: keyof ACStatusModel): Record<string, ACStatusModel[]> {
//         return data.reduce((acc: Record<string, ACStatusModel[]>, obj: ACStatusModel) => {
//             const key = obj[property] as string;
//             if (!acc[key]) {
//                 acc[key] = [];
//             }
//             acc[key].push(obj);
//             return acc;
//         }, {});
//     }

//     public get dataGroupedByRTLR(): Record<string, ACStatusModel[]> {
//         return this.groupedData;
//     }
// }

export interface ACStatusModel {
    RTLR_CODE: string;
    RTLR_NAME: string;
    SEQ: string;
    dlr_depot_code: string;
    dvs_type: string;
    dvs_subtype: string;
    dvs_cy: string;
    listChildACStatusModel: null;
}

export interface GroupedACSummary {
    RTLR_CODE: string;
    RTLR_NAME: string;
    DLR_CODE: string;
    CREDIT: number;
    OS: number;
    BALANCE: number;
    ACCOUNT_STATUS: string;
    COLOR: string;
    LOCK_ICON: string;
}

export class ACStatusGroupEntity {
    private readonly summaryList: GroupedACSummary[];

    constructor(data: ACStatusModel[]) {
        const grouped = this.groupByRTLR(data);
        this.summaryList = this.transformGroupedData(grouped);
    }

    private groupByRTLR(data: ACStatusModel[]): Record<string, ACStatusModel[]> {
        return data.reduce((acc, obj) => {
            const key = obj.RTLR_CODE;
            if (!acc[key]) acc[key] = [];
            acc[key].push(obj);
            return acc;
        }, {} as Record<string, ACStatusModel[]>);
    }

    private transformGroupedData(grouped: Record<string, ACStatusModel[]>): GroupedACSummary[] {
        return Object.entries(grouped).map(([code, items]) => {
            const name = items[0].RTLR_NAME;
            const dlrCode = items[0].dlr_depot_code;

            const credit = items.find(i => i.dvs_type === "CREDIT" && i.dvs_subtype === "LIMIT");
            const balanceEntry = items.find(i => i.dvs_type === "CREDIT" && i.dvs_subtype === "BALANCE");
            const osEntry = items.find(i => i.dvs_type === "OS" && i.dvs_subtype === "TOTAL");
            const accountStatusEntry = items.find(i => i.dvs_type === "OS" && i.dvs_subtype === "ACCOUNT LOCK");
            const accountStatus = accountStatusEntry && parseFloat(accountStatusEntry.dvs_cy) > 0 ? 'Locked' : 'Open';

            return {
                RTLR_CODE: code,
                RTLR_NAME: name,
                DLR_CODE: dlrCode,
                CREDIT: credit ? Number(parseFloat(credit.dvs_cy).toFixed(2)) : 0.00,
                OS: osEntry ? Number(parseFloat(osEntry.dvs_cy).toFixed(2)) : 0.00,
                BALANCE: balanceEntry ? Number(parseFloat(balanceEntry.dvs_cy).toFixed(2)) : 0.00,
                ACCOUNT_STATUS: accountStatus ? accountStatus : '-',
                COLOR: accountStatus === 'Locked' ? '#eb445a' : '#2dd36f',
                LOCK_ICON: accountStatus === 'Locked' ? 'lock-closed-outline' : 'lock-open-outline'
            };
        });
    }

    public get summary(): GroupedACSummary[] {
        return this.summaryList;
    }
}
