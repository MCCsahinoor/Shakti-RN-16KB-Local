export class EliteCircleApplicable {
    private _elite_circle_appl: string;

    constructor(ds: any[]) {
        const eliteValue = ds?.find(d => d.Key === 'Table0')?.Value?.Table?.[0]?.elite_circle_appl;
        this._elite_circle_appl = eliteValue || '';
    }

    public get elite_circle_appl(): string {
        return this._elite_circle_appl;
    }
}