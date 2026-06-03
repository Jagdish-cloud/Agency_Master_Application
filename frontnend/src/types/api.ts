export type ApiErrorPayload = {
  message: string;
  errors?: Array<{ path: string; message: string }>;
};

export class ApiError extends Error {
  readonly status: number;
  readonly errors?: Array<{ path: string; message: string }>;

  constructor(status: number, payload: ApiErrorPayload) {
    super(payload.message || `Request failed with status ${status}`);
    this.status = status;
    this.errors = payload.errors;
  }
}
