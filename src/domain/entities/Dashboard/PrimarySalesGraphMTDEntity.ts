type TrxEntry = {
    TRX_DATE: string;
    TRX_VALUE: number;
    TRX_MONTH: string;
};

type GraphInput = {
    Key: "Current Year" | "Last Year";
    Value: TrxEntry[];
}[];

type DailySales = {
    label: string;
    current: number;
    last: number;
};

export class PrimarySalesGraphMTDEntity {
    private readonly formattedSalesData: DailySales[];

    constructor(props: { graphData: GraphInput }) {
        this.formattedSalesData = this.processGraphData(props.graphData);
    }

    public get salesGraphData(): DailySales[] {
        return this.formattedSalesData;
    }

    private getOrdinalSuffix(day: number): string {
        if (day > 3 && day < 21) return 'th';
        switch (day % 10) {
            case 1: return 'st';
            case 2: return 'nd';
            case 3: return 'rd';
            default: return 'th';
        }
    }

    private getMonthName(month: number): string {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months[month];
    }

    private processGraphData(graphData: GraphInput): DailySales[] {
        const currentMap: Record<number, number> = {};
        const lastMap: Record<number, number> = {};

        const currentData = graphData.find(d => d.Key === "Current Year")?.Value || [];
        const lastData = graphData.find(d => d.Key === "Last Year")?.Value || [];

        currentData.forEach(entry => {
            const day = this.extractDay(entry.TRX_DATE);
            if (day !== null) currentMap[day] = entry.TRX_VALUE;
        });

        lastData.forEach(entry => {
            const day = this.extractDay(entry.TRX_DATE);
            if (day !== null) lastMap[day] = entry.TRX_VALUE;
        });

        const today = new Date();
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth(); // 0-based

        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const monthName = this.getMonthName(currentMonth);

        const result: DailySales[] = [];
        for (let day = 1; day <= daysInMonth; day++) {
            result.push({
                label: `${day}${this.getOrdinalSuffix(day)} ${monthName}`,
                current: this.lackFormattedSalesData(currentMap[day] || 0),
                last: this.lackFormattedSalesData(lastMap[day] || 0)
            });
        }

        return result;
    }

    private extractDay(dateStr: string): number | null {
        if (!dateStr) return null;
        const match = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{2})/);
        return match ? parseInt(match[1], 10) : null;
    }

    private lackFormattedSalesData(value: number): number {
        if (value === 0) return 0;
        const absValue = Math.abs(value);
        const formatted = absValue / 100000;
        return value < 0 ? -formatted : formatted;
    }

}
