export interface IPagination {
    page: number;
    limit: number;
    total?: number;
    search?: string;
}