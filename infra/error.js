export class ServiceError extends Error {
  constructor({ cause, message, action }) {
    super(message || "Serviço Temporariamente indisponível.", {
      cause,
    });

    this.name = "ServiceError";
    this.message = message;
    this.action = action || "Verificar se o serviço está disponível.";
    this.statusCode = 503;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      actions: this.action,
      status_code: this.statusCode,
    };
  }
}

export class MethodNotAllowedError extends Error {
  constructor() {
    super("O método HTTP utilizado não é permitido para esta requisição.");
    this.name = "MethodNotAllowedError";
    this.action = "Verifique o método HTTP utilizado.";
    this.statusCode = 405;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}

export class InternalServerError extends Error {
  constructor({ cause }) {
    super("Um erro interno inesperado aconteceu", {
      cause,
    });
    this.name = "InternalServerError";
    this.action = "Entre em contato com suporte.";
    this.statusCode = 500;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}

export class ValidationError extends Error {
  constructor({ message, action }) {
    super(message || "O campo informado é inválido.");
    this.name = "ValidationError";
    this.action = action || "Verificar o campo informado.";
    this.statusCode = 400;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}

export class NotFoundError extends Error {
  constructor({ message, action }) {
    super(message || "O recurso pesquisado não foi encontrado.");
    this.name = "NotFoundError";
    this.action = action || "Verificar o recurso pesquisado.";
    this.statusCode = 404;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}
