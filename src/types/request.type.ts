export interface RequestType {
    type: string;
    data: {
        user: string;
        duration: number;
        app: string;
        timestamp: string
    }
}