import {UrbanSiteApprovalItem} from './UrbanSiteApprovalItem.entities';

export class UrbanSiteApprovalResponse {
  private readonly pendingList: UrbanSiteApprovalItem[];
  private readonly approvedList: UrbanSiteApprovalItem[];
  private readonly rejectedList: UrbanSiteApprovalItem[];

  constructor(data: any[]) {
    // Extract all items from Table0
    const table0 = data.find((item: any) => item.Key === 'Table0')?.Value || [];

    // Convert all items to UrbanSiteApprovalItem
    const allItems = Array.isArray(table0)
      ? table0.map((x: any) => new UrbanSiteApprovalItem(x))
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

  public get PendingList(): UrbanSiteApprovalItem[] {
    return this.pendingList;
  }

  public get ApprovedList(): UrbanSiteApprovalItem[] {
    return this.approvedList;
  }

  public get RejectedList(): UrbanSiteApprovalItem[] {
    return this.rejectedList;
  }
}
