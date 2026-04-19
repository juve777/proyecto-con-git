export interface RequestWithBody {
  body: any;
  params: any;
  query: any;
}

export interface HandlerResponse {
  statusCode: number;
  data: any;
  error?: string;
}

export abstract class Handler {
  protected nextHandler: Handler | null = null;

  setNext(handler: Handler): Handler {
    this.nextHandler = handler;
    return handler;
  }

  async handle(request: RequestWithBody): Promise<HandlerResponse> {
    if (this.nextHandler) {
      return this.nextHandler.handle(request);
    }
    return {
      statusCode: 404,
      data: null,
      error: 'No handler found for this request'
    };
  }

  protected abstract canHandle(request: RequestWithBody): boolean;
  protected abstract process(request: RequestWithBody): Promise<HandlerResponse>;
}