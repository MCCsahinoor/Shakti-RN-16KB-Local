import {PrimaryInfoItem} from './PrimaryInfo.entities';
import {ProductItem} from './Product.entities';
import {PainterItem} from './Painter.entities';
import {RecordingItem} from './Recording.entities';
import {MeetImageItem} from './MeetImage.entities';
import {BillImageItem} from './BillImage.entities';

export class BDMeetDetailsResponse {
  private readonly primaryInfo: PrimaryInfoItem | null;
  private readonly productList: ProductItem[];
  private readonly painterList: PainterItem[];
  private readonly recordingList: RecordingItem[];
  private readonly meetImageList: MeetImageItem[];
  private readonly billImageList: BillImageItem[];

  constructor(data: any[]) {
    // Support both flat [Table0..Table5] and nested Table0.Value[{Key:TableX,Value:..}] formats
    const topLevelTable0 = data.find(item => item.Key === 'Table0');
    const isNested =
      Array.isArray(topLevelTable0?.Value) &&
      topLevelTable0?.Value[0]?.Key !== undefined;

    const sourceTables = isNested ? topLevelTable0?.Value || [] : data;

    const table0 =
      sourceTables.find((sub: any) => sub.Key === 'Table0')?.Value || [];
    const table1 =
      sourceTables.find((sub: any) => sub.Key === 'Table1')?.Value || [];
    const table2 =
      sourceTables.find((sub: any) => sub.Key === 'Table2')?.Value || [];
    const table3 =
      sourceTables.find((sub: any) => sub.Key === 'Table3')?.Value || [];
    const table4 =
      sourceTables.find((sub: any) => sub.Key === 'Table4')?.Value || [];
    const table5 =
      sourceTables.find((sub: any) => sub.Key === 'Table5')?.Value || [];

    this.primaryInfo =
      table0.length > 0 ? new PrimaryInfoItem(table0[0]) : null;
    this.productList = Array.isArray(table1)
      ? table1.map((x: any) => new ProductItem(x))
      : [];
    this.painterList = Array.isArray(table2)
      ? table2.map((x: any) => new PainterItem(x))
      : [];
    this.recordingList = Array.isArray(table3)
      ? table3.map((x: any) => new RecordingItem(x))
      : [];
    this.meetImageList = Array.isArray(table4)
      ? table4.map((x: any) => new MeetImageItem(x))
      : [];
    this.billImageList = Array.isArray(table5)
      ? table5.map((x: any) => new BillImageItem(x))
      : [];
  }

  public get PrimaryInfo(): PrimaryInfoItem | null {
    return this.primaryInfo;
  }
  public get ProductList(): ProductItem[] {
    return this.productList;
  }
  public get PainterList(): PainterItem[] {
    return this.painterList;
  }
  public get RecordingList(): RecordingItem[] {
    return this.recordingList;
  }
  public get MeetImageList(): MeetImageItem[] {
    return this.meetImageList;
  }
  public get BillImageList(): BillImageItem[] {
    return this.billImageList;
  }
}
