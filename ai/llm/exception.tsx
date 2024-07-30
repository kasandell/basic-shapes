export class SanitizationError extends Error {
  constructor(msg: string) {
    super(msg);

    // Set the prototype explicitly.
    Object.setPrototypeOf(this, SanitizationError.prototype);
  }
}

export class LLMException extends Error {
  constructor(msg: string) {
    super(msg);
    // Set the prototype explicitly.
    Object.setPrototypeOf(this, LLMException.prototype);
  }
}

export class InsufficientCreditsException extends Error {
  constructor(msg: string) {
    super(msg);
    // Set the prototype explicitly.
    Object.setPrototypeOf(this, LLMException.prototype);
  }
}