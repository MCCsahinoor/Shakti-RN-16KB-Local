export interface IStateItem {
  state_code: string;
  state_name: string;
  listStateListModel: any | null;
}

export class StateItem {
  private readonly state_code: string;
  private readonly state_name: string;
  private readonly listStateListModel: any | null;

  constructor(props: IStateItem) {
    this.state_code = props.state_code || '';
    this.state_name = props.state_name || '';
    this.listStateListModel = props.listStateListModel || null;
  }

  public get StateCode(): string {
    return this.state_code;
  }

  public get StateName(): string {
    return this.state_name;
  }

  public get ListStateListModel(): any | null {
    return this.listStateListModel;
  }
}

export interface IStateResponse {
  stateList: StateItem[];
}

export class StateResponse {
  private readonly stateList: StateItem[];

  constructor(data: any[]) {
    this.stateList =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: any) => new StateItem(item)) || [];
  }

  public get StateList(): StateItem[] {
    return this.stateList;
  }
}
