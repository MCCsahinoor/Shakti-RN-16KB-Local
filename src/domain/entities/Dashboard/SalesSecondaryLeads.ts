import { formatIndianCurrency } from "../../../presentation/utils/formatIndianCurrency";

export interface ISalesSecondaryXPLProps {
    Recieved_Brgr_Leads: string;
    Converted_Brgr_Leads: string;
    Job_Value_Brgr_Leads: string;
    Recieved_Other_Leads: string;
    Converted_Other_Leads: string;
    Job_Value_Other_Leads: string;
    TotalRecieved: string;
    TotalConverted: string;
    TotalJobValue: string;
}


export class SalesSecondaryLeads {
    private readonly Received_Brgr_Leads: string;
    private readonly Converted_Brgr_Leads: string;
    private readonly Job_Value_Brgr_Leads: string;
    private readonly Recieved_Other_Leads: string;
    private readonly Converted_Other_Leads: string;
    private readonly Job_Value_Other_Leads: string;
    private readonly Total_Recieved: string;
    private readonly Total_Converted: string;
    private readonly Total_JobValue: string;

    constructor(props: ISalesSecondaryXPLProps) {
        this.Received_Brgr_Leads = props.Recieved_Brgr_Leads;
        this.Converted_Brgr_Leads = props.Converted_Brgr_Leads;
        this.Job_Value_Brgr_Leads = props.Job_Value_Brgr_Leads;
        this.Recieved_Other_Leads = props.Recieved_Other_Leads;
        this.Converted_Other_Leads = props.Converted_Other_Leads;
        this.Job_Value_Other_Leads = props.Job_Value_Other_Leads;
        this.Total_Recieved = props.TotalRecieved;
        this.Total_Converted = props.TotalConverted;
        this.Total_JobValue = props.TotalJobValue;
    }

    public get Received_Berger_Leads(): string {
        return this.Received_Brgr_Leads;
    }

    public get Converted_Berger_Leads(): string {
        return this.Converted_Brgr_Leads;
    }

    public get Job_Value_Berger_Leads(): string {
        return formatIndianCurrency(this.Job_Value_Brgr_Leads);
    }

    public get Received_Other_Leads(): string {
        return this.Recieved_Other_Leads;
    }

    public get Converted_Other_Lead(): string {
        return this.Converted_Other_Leads;
    }

    public get Job_Value_Other_Lead(): string {
        return formatIndianCurrency(this.Job_Value_Other_Leads);
    }

    public get Total_XPL_Recieved(): string {
        return this.Total_Recieved;
    }

    public get Total_XPL_Converted(): string {
        return this.Total_Converted;
    }

    public get Total_XPL_JobValue(): string {
        return formatIndianCurrency(this.Total_JobValue);
    }

}