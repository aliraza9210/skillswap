export interface PaginationOptions {
    page: number;
    limit: number;
    skip: number;
}
export declare function getPagination(query: Record<string, any>, maxLimit?: number): PaginationOptions;
export declare function buildPaginationMeta(total: number, page: number, limit: number): {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
};
//# sourceMappingURL=pagination.d.ts.map