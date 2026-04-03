type TrxEntry = {
    TRX_DATE: string;
    TRX_VALUE: number;
    TRX_MONTH: string;
};

type SalesDataInput = {
    Key: "Current Year" | "Last Year";
    Value: TrxEntry[];
}[];

type MonthData = {
    label: string;
    current: number;
    last: number;
};

export class PrimarySalesGraphEntity {
    private readonly formattedSalesData: MonthData[];

    constructor(props: { graphData: SalesDataInput }) {
        this.formattedSalesData = this.processGraphData(props.graphData);
    }

    public get salesGraphData(): MonthData[] {
        return this.formattedSalesData;
    }

    private processGraphData(graphData: SalesDataInput): MonthData[] {
        const monthMap = ["Mar", "Apr", "May", "Jun", "July", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];

        const result: MonthData[] = monthMap.map(label => ({
            label,
            current: 0,
            last: 0
        }));

        graphData.forEach(group => {
            const isCurrent = group.Key === "Current Year";
            group.Value.forEach(entry => {
                const monthIndexOriginal = parseInt(entry.TRX_MONTH, 10) - 1; // 0 = Jan, 1 = Feb, ..., 11 = Dec

                // Map original index to custom monthMap index
                const reorderedIndex = (monthIndexOriginal + 10) % 12; // Shifts Jan (0) to index 10, Feb (1) to 11, Mar (2) to 0, etc.

                if (reorderedIndex >= 0 && reorderedIndex < 12) {
                    if (isCurrent) {
                        result[reorderedIndex].current += this.lackFormattedSalesData(entry.TRX_VALUE);
                    } else {
                        result[reorderedIndex].last += this.lackFormattedSalesData(entry.TRX_VALUE);
                    }
                }
            });
        });

        return result;
    }

    private lackFormattedSalesData(value: number): number {
        if (value === 0) return 0;
        const absValue = Math.abs(value);
        const formatted = absValue / 100000;
        return value < 0 ? -formatted : formatted;
    }
}

