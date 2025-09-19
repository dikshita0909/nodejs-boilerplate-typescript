import { NextFunction, Request, Response } from "express";
import { messages } from "./../utils/common/message";
interface IExtendedResponse extends Response {
    success?: any
    error?: any
}

export const responseFormatter = (
    req: Request,
    res: IExtendedResponse,
    next: NextFunction
): void => {
    res.error = (error: any, code: number = 400) => {
        if (typeof error === 'string') {
            error = new Error(getMessage(error, 'error'));
            error.status = code;
        }
        throw error;
    }
    res.success = (result: IResponseData) => {
        let { data, code } = result;
        const message = getMessage(code, 'success');
        return res.json({ data, message });
    }
    next();
};

export const getMessage = (code: string, type: string) => {
    return messages[type][code];
}