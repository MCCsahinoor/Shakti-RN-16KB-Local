export interface IUserMessage {
    listAppMsgMaster: null | string;
    msg_content: string;
    msg_id: number;
    msg_subject: string;
}

export class UserMessageEntities { 
    private readonly listAppMsgMaster: null | string;
    private readonly msg_content: string;
    private readonly msg_id: number;
    private readonly msg_subject: string;

    constructor(props: IUserMessage) {
        this.listAppMsgMaster = props.listAppMsgMaster;
        this.msg_content = props.msg_content;
        this.msg_id = props.msg_id;
        this.msg_subject = props.msg_subject;
    }
    
    public get ListAppMsgMaster() {
        return this.listAppMsgMaster;
    }
    
    public get MsgContent() {
        return this.msg_content;
    }
    
    public get MsgId() {
        return this.msg_id;
    }
    
    public get MsgSubject() {
        return this.msg_subject;
    }
    

}