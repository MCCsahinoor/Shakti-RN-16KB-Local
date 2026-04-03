import { IdeaApprovalItem } from './IdeaApprovalItem.entities';

export class IdeaApprovalResponse {
  private readonly pendingList: IdeaApprovalItem[];
  private readonly approvedList: IdeaApprovalItem[];
  private readonly rejectedList: IdeaApprovalItem[];

  constructor(data: any[]) {
    console.log("IdeaApprovalResponse", data);
    // Extract all items from Table0
    const table0 = data.find((item: any) => item.Key === 'Table0')?.Value || [];

    // Convert all items to IdeaApprovalItem
    const allItems = Array.isArray(table0)
      ? table0.map((x: any) => new IdeaApprovalItem(x))
      : [];

    // Filter items based on dealer_apprv_status
    this.pendingList = allItems.filter(
      item => item.DealerApprvStatus === 'Pending',
    );
    this.approvedList = allItems.filter(
      item => item.DealerApprvStatus === 'Approved',
    );
    this.rejectedList = allItems.filter(
      item => item.DealerApprvStatus === 'Rejected',
    );
  }

  public get PendingList(): IdeaApprovalItem[] {
    return this.pendingList;
  }

  public get ApprovedList(): IdeaApprovalItem[] {
    return this.approvedList;
  }

  public get RejectedList(): IdeaApprovalItem[] {
    return this.rejectedList;
  }
}