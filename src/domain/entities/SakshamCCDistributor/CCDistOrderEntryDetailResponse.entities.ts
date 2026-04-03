import {
  CCDistOrderEntryDetailHeader,
  ICCDistOrderEntryDetailHeader,
} from './CCDistOrderEntryDetailHeader.entities';
import {
  CCDistOrderEntryDetailItem,
  ICCDistOrderEntryDetailItem,
} from './CCDistOrderEntryDetailItem.entities';

export class CCDistOrderEntryDetailResponse {
  private readonly header: CCDistOrderEntryDetailHeader | null;
  private readonly details: CCDistOrderEntryDetailItem[];

  constructor(data: any[]) {
    // Find header data (Key: "Hdr")
    const headerData = data.find(item => item.Key === 'Hdr')?.Value;
    this.header =
      headerData && headerData.length > 0
        ? new CCDistOrderEntryDetailHeader(
            headerData[0] as ICCDistOrderEntryDetailHeader,
          )
        : null;

    // Find details data (Key: "Dtls")
    const detailsData = data.find(item => item.Key === 'Dtls')?.Value;
    this.details =
      detailsData && Array.isArray(detailsData)
        ? detailsData.map(
            (item: ICCDistOrderEntryDetailItem) =>
              new CCDistOrderEntryDetailItem(item),
          )
        : [];
  }

  public get Header(): CCDistOrderEntryDetailHeader | null {
    return this.header;
  }

  public get Details(): CCDistOrderEntryDetailItem[] {
    return this.details;
  }
}
