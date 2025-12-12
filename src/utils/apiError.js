class ApiError extends Error {
  constructor(
    status,
    message = "somthing went wrong ",
    stack = "",
    error = []
  ) {
    super(message);
    (this.status = status),
      (this.data = null),
      (this.message = message),
      (this.success = false),
      (this.error = error);

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}


export default ApiError