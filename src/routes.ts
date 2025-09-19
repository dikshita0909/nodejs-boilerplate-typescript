import { Application, NextFunction, Request, Response } from "express";
import {
  ExpressErrorMiddlewareInterface,
  Middleware,
  useExpressServer,
} from "routing-controllers";
import UserController from "./api/user/user.controller";
import "./utils/common/constant";
// import "./utils/common/common-types"

@Middleware({ type: "after" })
export class HttpErrorHandler implements ExpressErrorMiddlewareInterface {
    error(error: any, request: Request, response: Response, next: NextFunction) {
        console.log(error);
        const errorObj: any = { message: error.message || "An error occurred" };
        if (error?.errors && Array.isArray(error.errors)) {
            errorObj.errors = error.errors
                .flatMap((err: any) => Object.values(err.constraints || {}));
        }
        if (error.details) {
            errorObj.details = error.details;
        }
        response.status(error.status || 400).json(errorObj);
    }
}

const basePath = "/api";
function initRoute(app: Application) {
  useExpressServer(app, {
    cors: true,
    middlewares: [HttpErrorHandler],
    controllers: [UserController],
    defaultErrorHandler: false,
    routePrefix: basePath,
  });
}

export default initRoute;
