import {
  Body,
  Get,
  JsonController,
  Post,
  Put,
  Req,
  Res,
  UseBefore,
} from "routing-controllers";
import Container from "typedi";
import { UserService } from "./user.service";
import bcrypt from "bcrypt";
import { SALT_ROUNDS } from "../../config";
import { getToken } from "../../utils/common/jwt";
import { AuthValidator } from "../../middlewares/auth";
import * as UserDTO from "./user.dto";

@JsonController("/user")
export default class UserController {
  protected _userService: UserService;
  protected _throw: TypeofErrorFunc;
  constructor() {
    this._userService = Container.get(UserService);
    this._throw = Container.get("ErrorHandler");
  }

  @Post("/sign-up", { transformRequest: true })
  async SignUpUser(
    @Res() res: IExtendedResponse,
    @Body() body: UserDTO.SignUpUserPayload
  ) {
    try {
      const { name, email, password } = body;
      if (!name || !email || !password) return this._throw("MISSING_DETAILS");
      const userExist = await this._userService.findOne({ email });
      if (userExist) {
        return this._throw("EMAIL_EXIST");
      }
      const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
      const user = await this._userService.save({
        name,
        email,
        password: hashedPassword,
      });
      if (user) {
        return res.success({ data: user, code: "SIGN_UP_SUCCESS" });
      }
    } catch (error) {
      throw error;
    }
  }

  @Post("/sign-in", { transformRequest: true })
  async SignInUser(
    @Res() res: IExtendedResponse,
    @Body() body: UserDTO.SignInUserPayload
  ) {
    try {
      const { email, password } = body;
      if (!email || !password) return this._throw("MISSING_DETAILS");
      const userExist = await this._userService.findOne({ email });
      if (!userExist) {
        return this._throw("INVALID_DETAILS");
      }
      const isMatch = await bcrypt.hash(
        password.toString(),
        userExist.password
      );

      if (!isMatch) {
        return this._throw("INVALID_DETAILS");
      }

      let token;
      if (userExist) {
        token = getToken({
          _id: userExist._id,
          name: userExist.name,
          email: userExist.email,
        });

        const data = {
          user: userExist,
          token,
        };
        return res.success({ data, code: "SIGN_IN_SUCCESS" });
      }
    } catch (error) {
      throw error;
    }
  }

  @Put("/update", { transformRequest: true })
  @UseBefore(AuthValidator)
  async UpdateUser(
    @Req() req: IExtendedRequest,
    @Res() res: IExtendedResponse,
    @Body() body: UserDTO.UpdateUserProfilePayload
  ) {
    try {
      const { _id } = req.context?.user;

      const user = await this._userService.findOne({ _id });
      if (!user) {
        return this._throw("USER_NOT_FOUND");
      }
      const { name } = body;

      const userDetails = await this._userService.findByIdAndUpdate(
        { _id: user._id },
        {
          name,
        },
        { new: true }
      );
      return res.success({ data: userDetails, code: "USER_UPDATE_SUCCESS" });
    } catch (error) {
      throw error;
    }
  }
  
}
