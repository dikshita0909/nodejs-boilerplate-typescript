import { ExpressMiddlewareInterface } from "routing-controllers";
import Container from "typedi";
import { UserService } from "../api/user/user.service";
import { NextFunction, Request, Response } from "express";
import { verify } from "../utils/common/jwt";

export class AuthValidator implements ExpressMiddlewareInterface {
  protected _userService = Container.get(UserService);
  protected _throw: any = Container.get("ErrorHandler");
  async use(req: Request, res: Response, next: NextFunction) {
    try {
      const accessToken: string | undefined = req.headers.authorization;
      if (!accessToken) {
        return this._throw("AUTH-001", 401);
      }
      const token = accessToken.slice(7);
      if (!token) this._throw("AUTH-001", 401);
      const { _id } = await verify(token);
      const user = await this._userService.findOne({ _id });
      if (!user) this._throw("AUTH-001", 401);
      Object.assign(req, { context: { user } });
      next();
    } catch (error) {
      throw this._throw(error, 401);
    }
  }
}
