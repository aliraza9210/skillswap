export declare class ApiResponse<T = any> {
    success: boolean;
    data: T;
    message: string;
    constructor(statusCode: number, data: T, message?: string);
}
//# sourceMappingURL=ApiResponse.d.ts.map