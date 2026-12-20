export class ApiResponse<T = any> {
  success: boolean;
  data: T;
  message: string;

  constructor(statusCode: number, data: T, message: string = 'Success') {
    this.success = statusCode < 400;
    this.data = data;
    this.message = message;
  }
}
