import { QuotationLogDetailsEntities } from "./QuotationLogDetails.entities";

export interface IQuotationLogDetailsValue {
    clr_sku_code: string;
    clr_sku_desc: string;
    clr_sku_dnp: string;
    clr_sku_mrp: string;
    base_sku_code: string;
    base_sku_desc: string;
    base_sku_dnp: string;
    base_sku_mrp: string;
    sku_short_desc: string;
    RGB_CLRNT: string;
    scb_shot: string;
    RGB_COLOR: string;
    et_qty: string;
    scb_clr_code: string;
    scb_clr_name: string;
}

export interface IGroupedQuotation {
    finalPrice: number;
    baseMrp: number;
    base_sku_code: string;
    grpName: string;
    inFavourite: boolean;
    quantity: number;
    total: number;
    shadeData: {
        scb_clr_code: string;
        scb_clr_name: string;
        RGB: string;
    };
    clr: IQuotationLogDetailsValue[];
    uniqueId: string;
    netTotal: number;
}

export class QuotationLogDetailsService {
    private items: QuotationLogDetailsEntities[];

    constructor(items: QuotationLogDetailsEntities[]) {
        this.items = items;
    }

    // ✅ Static method for direct use without creating an instance manually
    public static groupByBaseSku(items: QuotationLogDetailsEntities[]): IGroupedQuotation[] {
        return new QuotationLogDetailsService(items).groupByBaseSkuInternal();
    }

    // Internal instance method (used by static method)
    private groupByBaseSkuInternal(): IGroupedQuotation[] {
        const grp: Record<string, IGroupedQuotation> = {};

        this.items.forEach((item) => {
            const baseSkuCode = item.BaseSkuCode;

            if (grp.hasOwnProperty(baseSkuCode)) {
                grp[baseSkuCode].total += parseFloat(item.ClrSkuMrp);
                grp[baseSkuCode].finalPrice = grp[baseSkuCode].baseMrp + grp[baseSkuCode].total;
                grp[baseSkuCode].clr.push(this.mapToInterface(item));
            } else {
                const baseMrp = parseFloat(item.BaseSkuMrp);
                const clrMrp = parseFloat(item.ClrSkuMrp);

                grp[baseSkuCode] = {
                    baseMrp,
                    base_sku_code: item.BaseSkuCode,
                    grpName: item.BaseSkuDesc,
                    inFavourite: true,
                    quantity: parseFloat(item.EtQty),
                    total: clrMrp,
                    finalPrice: baseMrp + clrMrp,
                    shadeData: {
                        scb_clr_code: item.ScbClrCode,
                        scb_clr_name: item.ScbClrName,
                        RGB: item.RgbColor,
                    },
                    clr: [this.mapToInterface(item)],
                    uniqueId: this.generateGUID(),
                    netTotal: 0,
                };
            }
        });

        return Object.values(grp);
    }

    private mapToInterface(item: any): IQuotationLogDetailsValue {
        return {
            clr_sku_code: item.ClrSkuCode,
            clr_sku_desc: item.ClrSkuDesc,
            clr_sku_dnp: item.ClrSkuDnp,
            clr_sku_mrp: item.ClrSkuMrp,
            base_sku_code: item.BaseSkuCode,
            base_sku_desc: item.BaseSkuDesc,
            base_sku_dnp: item.BaseSkuDnp,
            base_sku_mrp: item.BaseSkuMrp,
            sku_short_desc: item.SkuShortDesc,
            RGB_CLRNT: item.RgbClrnt,
            scb_shot: item.ScbShot,
            RGB_COLOR: item.RgbColor,
            et_qty: item.EtQty,
            scb_clr_code: item.ScbClrCode,
            scb_clr_name: item.ScbClrName,
        };
    }

    private generateGUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = Math.random() * 16 | 0;
            var v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
}
