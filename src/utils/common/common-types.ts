import { Response, Request } from "express";
import {CONSTANTS} from "./constant"

declare global {
  type TCONSTANTS = typeof CONSTANTS
  interface IExtendedResponse extends Response {
    success: any;
    formatter: IResponseFormatter;
    error: any;
  }

  interface IExtendedRequest extends Request {
    files?: any;
    context?: IRequestContext;
  }

  interface IRequestContext {
    user: any;
  }

  type GenericObject = Record<string, any>;

  interface IResponseData {
    data: GenericObject | null;
    code: string;
  }

  interface IResponseSuccessFormatter {
    (data: GenericObject, status: boolean, code: string): IOkFormatter;
  }

  interface IErrorFormatter {
    status: boolean;
    error: {
      code: string;
      message: string;
      data: GenericObject | null;
      errorStack: Error | undefined;
    };
    success: null;
  }

  interface IOkFormatter {
    status: boolean;
    success: {
      code: string;
      message: string;
      data: Record<string, any>;
    };
    error: null;
  }

  interface IResponseErrorFormatter {
    (
      data: GenericObject | null,
      status: boolean,
      code: string,
      err?: Error
    ): IErrorFormatter;
  }

  interface CustomError {
    (err?: any, status?: number): void;
  }

  interface IResponseFormatter {
    error: IResponseErrorFormatter;
    ok: IResponseSuccessFormatter;
  }

  type TypeofErrorFunc = (error: any, code?: number) => never;

}

export {};
