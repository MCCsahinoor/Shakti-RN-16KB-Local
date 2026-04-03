import { Datum } from "../../../infrastructure/repositories/Dashboard/Dashboard.interface";

export class OrderStepDetailsEntity {
    private readonly allOrderSteps: any[];

    constructor(props: Datum[]) {
        this.allOrderSteps = this.OrderStepsByStep(props ?? []);
    }

    public get OrderSteps() {
        return this.allOrderSteps;
    }

    public OrderStepsByStep(steps: Datum[]) {
        const stepMap = new Map<string, string>();

        steps.forEach((item) => {
            stepMap.set(item.Key, item.Value);
        });

        const definedSteps = [
            { key: 'Order Placed', stage: 'Placed', icon: 'https://i.ibb.co/SXHpDLKf/placed.png' },
            { key: 'Order Pushed', stage: 'Pushed', icon: 'https://i.ibb.co/gF6rBw3x/Pushed.png' },
            { key: 'Order Booked', stage: 'Booked', icon: 'https://i.ibb.co/gLZz3kCQ/Booked.png' },
            { key: 'Order Confirmed', stage: 'Confirmed', icon: 'https://i.ibb.co/9mTj6cXM/booking.png' },
            { key: 'Invoice Generated', stage: 'Invoice Generation', icon: 'https://i.ibb.co/QFwvqTTH/IV.png' },
            { key: 'Despatched', stage: 'Despatched', icon: 'https://i.ibb.co/Q3t1837t/Despatched.png' },
        ];

        return definedSteps.map((step) => {
            const time = stepMap.get(step.key) || ''; 
            return {
                stage: step.stage,
                status: time === 'Pending' ? 'Pending' : 'Done',
                time: time != 'Pending' ? time : '',
                icon: step.icon,
                completed: time != 'Pending' ? true : false,
            };
        });
    }
}
