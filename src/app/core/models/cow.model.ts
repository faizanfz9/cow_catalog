export interface Cow {
    id: string;
    sex: 'Male' | 'Female';
    pen: string;
    status: 'Active' | 'In Treatment' | 'Deceased';
    weight?: number;
    lastEventDate?: string;
    events?: CowEvent[]
}

export interface CowEvent {
    date: string;
    description: string;
}