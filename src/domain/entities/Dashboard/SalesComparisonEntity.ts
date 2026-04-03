// Define the structure for individual sales data
export interface ISalesData {
    last_year_value: number;
    current_year_value: number;
    growth_value: number;
}

// Define the structure of each type entry (MTD, YTD, TODAY)
export interface ISalesEntry {
    type: string;
    SalesValueData: ISalesData;
    SalesVoulmeData: ISalesData;
}

// Main Entity Class
export class SalesComparisonEntity {
    private readonly salesEntries: ISalesEntry[];

    constructor(data: ISalesEntry[]) {
        this.salesEntries = data;
    }

    public get allData(): ISalesEntry[] {
        return this.salesEntries;
    }

    public getEntryByType(type: string): ISalesEntry | undefined {
        return this.salesEntries.find(entry => entry.type === type.toUpperCase());
    }
    public getMTD(): ISalesEntry {
        const entry = this.getEntryByType('MTD');
        if (!entry) {
            throw new Error('MTD entry not found');
        }
        return entry;
    }

    public getYTD(): ISalesEntry {
        const entry = this.getEntryByType('YTD');
        if (!entry) {
            throw new Error('YTD entry not found');
        }
        return entry;
    }

    public getToday(): ISalesEntry {
        const entry = this.getEntryByType('TODAY');
        if (!entry) {
            throw new Error('TODAY entry not found');
        }
        return entry;
    }
}
