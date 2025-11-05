import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Account } from "./accounts.schema";
import { Model, UpdateWriteOpResult } from "mongoose";
import {
  AccountCreateInputDto,
  AccountGetInputDto,
  AccountListInputDto,
  AccountsDeleteInputDto,
  AccountsDestroyDto,
  AccountUpdateInputDto,
  LoginDto,
  PasswordRecoveryCodeConfirmDto,
  PasswordRecoveryConfirmDto,
  PasswordRecoverySendCodeDto,
  RegistrationDto
} from "./accounts.dto";
import * as bcrypt from "bcrypt";
import { TokenService } from "../../../Libs/Token/Token.service";
import { UtilsService } from "../../../Libs/Utils/Utils.service";
import { EmailsService } from "@dopaminers/emails";
import { CommonResponseDto, QueryOptionsDto } from "../../Common/common.dto";
import { PermissionsService } from "../../Permissions/Permissions/permissions.service";

@Injectable()
export class AccountsService {
  constructor(
    @InjectModel(Account.name) private AccountDataModel: Model<Account>,
    private tokenService: TokenService,
    private utilsService: UtilsService,
    private emailsService: EmailsService,

    @Inject(forwardRef(() => PermissionsService))
    private permissionsService: PermissionsService
  ) {}

  /*** CRUD ***/

  /**
   * @fn get
   * @description Get function
   * @note: This function is used to get a single account
   * @param data
   */
  async get(data: AccountGetInputDto = {}): Promise<Account> {
    return await this.AccountDataModel.findOne(
      {
        ...data,
        deletedAt: null,
        active: true
      }
    ).exec();
  }

  /**
   * @fn list
   * @description List function
   * @note: This function is used to get a list of accounts
   * @param data
   * @param options
   */
  async list(data: AccountListInputDto = {}, options: QueryOptionsDto = {}): Promise<Account[]> {
    return await this.AccountDataModel.find({
      ...data,
      deletedAt: null,
      active: true
    }, {
      password: 0,
      device_id: 0,
      temporary_code_recovery: 0,
      code_recovery_try: 0,
    })
      .limit(options?.limit)
      .skip(this.utilsService.offsetCalculation(options.page, options.limit))
      .sort(options?.sort)
      .exec();
  }

  /**
   * @fn create
   * @description Create function
   * @note: This function is used to create a new account
   * @param data
   */
  async create(data: AccountCreateInputDto): Promise<Account> {
    return await this.AccountDataModel.create(data);
  }

  /**
   * @fn update
   * @description Update function
   * @note: This function is used to update a account
   * @param data
   * @param update
   */
  async update(data: AccountGetInputDto, update: AccountUpdateInputDto): Promise<Account> {
    return this.AccountDataModel.findOneAndUpdate(data, update, {
      new: true
    });
  }

  /**
   * @fn delete
   * @description Delete function
   * @note: This function is used to delete a account
   * @param data
   */
  async delete(data: AccountsDeleteInputDto): Promise<UpdateWriteOpResult> {
    return this.AccountDataModel.updateMany(data, { deletedAt: new Date() });
  }

  /**
   * @fn destroy
   * @description Destroy function
   * @note: This function is used to destroy a account
   * @param data
   */
  async destroy(data: AccountsDestroyDto = {}): Promise<void> {
    await this.AccountDataModel.deleteMany(data);
  }


  /*** UTILS ***/

  /***
   * @fn emailExist
   * @description EmailExist function
   * @note: This function is used to check if an email exists in the accounts collection
   * @param data
   */
  async emailExist(data: { email: string }): Promise<boolean> {
    const { email } = data;

    if (!email) {
      return false;
    }

    const account = await this.get({
      email: email,
    });

    return !!account?._id;
  }

  /***
   * @fn nameExist
   * @description nameExist function
   * @note: This function is used to check if a name exists in the accounts collection
   * @param data
   */
  async nameExist(data: { name: string }): Promise<boolean> {
    const { name } = data;

    if (!name) {
      return false;
    }

    const account = await this.get({
      name: name,
    });

    return !!account?._id;
  }



  /*** AUTHENTICATION ***/

  /***
   * @fn Login
   * @description Login function
   * @note: This function is used to log in a user
   * @param data
   */
  async login(data: LoginDto): Promise<CommonResponseDto> {

    const { email, password, device_id, social_login } = data;

    if (!email) {
      return {
        response: "EMAIL_REQUIRED",
        responseStatus: false
      };
    }

    if (!password && !social_login) {
      return {
        response: "PASSWORD_REQUIRED",
        responseStatus: false
      };
    }

    const account_data = await this.get({
      email
    });

    if (!account_data) {
      return {
        response: "ACCOUNT_NOT_EXIST",
        responseStatus: false
      };
    }

    if (!account_data.active) {
      return {
        response: "ACCOUNT_INACTIVE",
        responseStatus: false
      };
    }

    if(!await this.permissionsService.havePermission({
      account: account_data,
      key: "LOGIN_ACCESS"
    })) {
     throw new Error("PERMISSION_DENIED");
    }

    let check = false;

    if (!social_login) {
      const hashed_pass = account_data.password;
      check = await bcrypt.compare(password, hashed_pass);
    } else if (password) {
      check = true;
    }

    if (check) {

      await this.update(
        { _id: account_data._id },
        {
          device_id,
          social_login
        }
      );

      return {
        refreshToken: await this.tokenService.createRefreshToken(account_data),
        token: await this.tokenService.createToken(account_data),
        response: "success",
        responseStatus: true,
        account: account_data
      };
    } else {
      return {
        response: "WRONG_PASSWORD",
        responseStatus: false
      };
    }
  }

  /***
   * @fn Registration
   * @description Registration function
   * @note: This function is used to register a new user
   * @param data
   */
  async registration(data: RegistrationDto): Promise<CommonResponseDto> {
    const { email, password, acceptance = false, device_id = null, name, social_login } = data;

    if (!acceptance) {
      return {
        response: "ACCEPTANCE_REQUIRED",
        responseStatus: false
      };
    }

    if (!email) {
      return {
        response: "EMAIL_REQUIRED",
        responseStatus: false
      };
    }

    if (!password) {
      return {
        response: "PASSWORD_REQUIRED",
        responseStatus: false
      };
    }

    if (!this.utilsService.validateEmail(email)) {
      return {
        response: "EMAIL_FORMAT_ERROR",
        responseStatus: false
      };
    }

    const email_check = await this.emailExist({ email });

    if (email_check) {
      return {
        response: "EMAIL_ALREADY_EXIST",
        responseStatus: false
      };
    }

    const name_check = await this.nameExist({
      name,
    });

    if (name_check) {
      return {
        response: "NAME_ALREADY_EXIST",
        responseStatus: false
      };
    }

    if (!this.utilsService.validatePassword(password)) {
      return {
        response: "PASSWORD_FORMAT_ERROR",
        responseStatus: false
      };
    }

    const hashedPassword = await bcrypt.hash(password, 5);

    const account = await this.create({
      email,
      password: hashedPassword,
      active: true,
      device_id,
      name,
      social_login,
      new_account: true
    });

    account.password = undefined;

    return {
      response: "success",
      responseStatus: true,
      token: await this.tokenService.createToken(account),
      refreshToken: await this.tokenService.createToken(account)
    };
  }


  /*** RECOVERY PASSWORD ***/

  /***
   * @fn PasswordRecoveryEmail (STEP 1)
   * @description PasswordRecoveryEmail function
   * @note: This function is used to send an email with the recovery code
   * @param data
   */
  async passwordRecoverySendCode(data: PasswordRecoverySendCodeDto) {
    const { email } = data;

    if (!email) {
      return {
        response: "EMAIL_REQUIRED",
        responseStatus: false
      };
    }

    const account = await this.get({
      email: email,
    });

    if (!account) {
      return {
        response: "EMAIL_NOT_EXIST",
        responseStatus: false
      };

    }

    const temporary_code = this.utilsService.makeRandomString(5).toUpperCase();

    await this.update({
      _id: account._id
    }, {
      temporary_code_recovery: temporary_code,
      code_recovery_try: 0
    });

    //#TODO - Cambiare il testo dell'email
    await this.emailsService.sendEmail({
      subject: "Habits - Password Recovery",
      to: [email],
      html: `Il tuo codice di autenticazione per il recupero password è "${temporary_code}".`
    });

    return {
      response: "success",
      responseStatus: true
    };
  }

  /***
   * @fn PasswordRecoveryCodeConfirm (STEP 2)
   * @description PasswordRecoveryCodeConfirm function
   * @note: This function is used to confirm the recovery code
   * @param data
   */
  async passwordRecoveryCodeConfirm(data: PasswordRecoveryCodeConfirmDto) {
    const { email, temporary_code } = data;

    if (!temporary_code) {
      return {
        response: "PASSWORD_RECOVERY_CODE_REQUIRED",
        responseStatus: false
      };
    }

    if (!email) {
      return {
        response: "EMAIL_REQUIRED",
        responseStatus: false
      };
    }

    const account = await this.get({
      email: email,
    });

    if (!account) {
      return {
        response: "EMAIL_NOT_EXIST",
        responseStatus: false
      };
    }

    if (!account.temporary_code_recovery) {
      return {
        response: "PASSWORD_RECOVERY_CODE_EXPIRED",
        responseStatus: false
      };
    }

    if (account.temporary_code_recovery !== temporary_code) {
      if (account.code_recovery_try < 2) {
        await this.update({
          _id: account._id
        }, {
          code_recovery_try: account.code_recovery_try + 1
        });
        return {
          response: "PASSWORD_RECOVERY_CODE_NOT_VALID",
          responseStatus: false
        };
      } else {
        await this.update({
          _id: account._id
        }, {
          temporary_code_recovery: null,
          code_recovery_try: 0
        });
        return {
          response: "PASSWORD_RECOVERY_CODE_EXPIRED",
          responseStatus: false
        };
      }
    }

    return {
      response: "success",
      responseStatus: true
    };
  }

  /***
   * @fn PasswordRecoveryConfirm (STEP 3)
   * @description PasswordRecoveryConfirm function
   * @note: This function is used to confirm and save the new password
   * @param data
   */
  async passwordRecoveryConfirm(data: PasswordRecoveryConfirmDto) {
    const { email, temporary_code, password } = data;

    if (!password) {
      return {
        response: "PASSWORD_REQUIRED",
        responseStatus: false
      }
    }

    if (!temporary_code) {
      return {
        response: "PASSWORD_RECOVERY_CODE_REQUIRED",
        responseStatus: false
      }
    }

    if (!email) {
      return {
        response: "EMAIL_REQUIRED",
        responseStatus: false
      }
    }

    if (!this.utilsService.validatePassword(password)) {
      return {
        response: "PASSWORD_FORMAT_ERROR",
        responseStatus: false
      }
    }

    const account = await this.get({
      email: email,
    });

    if (!account) {
      return {
        response: "EMAIL_NOT_EXIST",
        responseStatus: false
      }
    }

    if (!account.temporary_code_recovery) {
      return {
        response: "PASSWORD_RECOVERY_CODE_EXPIRED",
        responseStatus: false
      }
    }

    if (account.temporary_code_recovery !== temporary_code) {
      return {
        response: "PASSWORD_RECOVERY_CODE_NOT_VALID",
        responseStatus: false
      }
    }

    const new_password = await bcrypt.hash(password, 5);

    await this.update({
      _id: account._id
    }, {
      password: new_password,
      temporary_code_recovery: null,
      code_recovery_try: 0
    });

    return {
      response: "success",
      responseStatus: true
    };
  }

}
