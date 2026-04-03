// Entities for XP Lead LOV lists, following MeetLovResponse pattern

export interface IXpLovItem {
    lov_type: string;
    lov_code: string;
    lov_value: string;
}

export class XpLovItem {
    private readonly lov_type: string;
    private readonly lov_code: string;
    private readonly lov_value: string;

    constructor(props: IXpLovItem) {
        this.lov_type = props.lov_type || '';
        this.lov_code = props.lov_code || '';
        this.lov_value = props.lov_value || '';
    }

    public get LovType(): string {
        return this.lov_type;
    }

    public get LovCode(): string {
        return this.lov_code;
    }

    public get LovValue(): string {
        return this.lov_value;
    }

    toJson(): any {
        return {
            lov_type: this.lov_type,
            lov_code: this.lov_code,
            lov_value: this.lov_value,
        };
    }
}

export class XpLeadLovResponse {
    private salutationList: XpLovItem[];
    private intExtList: XpLovItem[];
    private paintingTypeList: XpLovItem[];
    private siteTypeList: XpLovItem[];
    private paintingCategoryList: XpLovItem[];
    private floorTypeList: XpLovItem[];
    private roomTypeList: XpLovItem[];
    private waterPoofingIntList: XpLovItem[];
    private waterPoofingExtList: XpLovItem[];
    private languageList: XpLovItem[];
    private leadCategoryList: XpLovItem[];

    constructor(data: any[]) {
        // Initialize all lists as empty arrays
        this.salutationList = [];
        this.intExtList = [];
        this.paintingTypeList = [];
        this.siteTypeList = [];
        this.paintingCategoryList = [];
        this.floorTypeList = [];
        this.roomTypeList = [];
        this.waterPoofingIntList = [];
        this.waterPoofingExtList = [];
        this.languageList = [];
        this.leadCategoryList = [];

        // Map each table to its corresponding list
        for (const table of data) {
            if (table?.Key && Array.isArray(table?.Value)) {
                const mappedItems = table.Value.map((item: any) => new XpLovItem(item).toJson());

                switch (table.Key) {
                    case 'Table0':
                        (this as any).salutationList = mappedItems;
                        break;
                    case 'Table1':
                        (this as any).intExtList = mappedItems;
                        this.IntExtList = mappedItems;
                        break;
                    case 'Table2':
                        (this as any).paintingTypeList = mappedItems;
                        break;
                    case 'Table3':
                        (this as any).siteTypeList = mappedItems;
                        break;
                    case 'Table4':
                        (this as any).paintingCategoryList = mappedItems;
                        break;
                    case 'Table5':
                        (this as any).floorTypeList = mappedItems;
                        break;
                    case 'Table6':
                        (this as any).roomTypeList = mappedItems;
                        break;
                    case 'Table7':
                        (this as any).waterPoofingIntList = mappedItems;
                        break;
                    case 'Table8':
                        (this as any).waterPoofingExtList = mappedItems;
                        break;
                    case 'Table9':
                        (this as any).languageList = mappedItems;
                        break;
                    case 'Table10':
                        (this as any).leadCategoryList = mappedItems;
                        break;
                }
            }
        }
    }

    get SalutationList(): XpLovItem[] {
        return this.salutationList;
    }

    get IntExtList(): XpLovItem[] {
        return this.intExtList;
    }

    get PaintingTypeList(): XpLovItem[] {
        return this.paintingTypeList;
    }

    get SiteTypeList(): XpLovItem[] {
        return this.siteTypeList;
    }

    get PaintingCategoryList(): XpLovItem[] {
        return this.paintingCategoryList;
    }

    get FloorTypeList(): XpLovItem[] {
        return this.floorTypeList;
    }

    get RoomTypeList(): XpLovItem[] {
        return this.roomTypeList;
    }

    get WaterPoofingIntList(): XpLovItem[] {
        return this.waterPoofingIntList;
    }

    get WaterPoofingExtList(): XpLovItem[] {
        return this.waterPoofingExtList;
    }

    get LanguageList(): XpLovItem[] {
        return this.languageList;
    }

    get LeadCategoryList(): XpLovItem[] {
        return this.leadCategoryList;
    }

    set IntExtList(value: XpLovItem[]) {
        this.intExtList = value;
    }
}