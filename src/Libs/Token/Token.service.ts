import { JwtService } from "@nestjs/jwt";
import { Injectable } from "@nestjs/common";
import { VerifyRefreshTokenInputDto, VerifyTokenInputDto } from "./Token.dto";

@Injectable()
export class TokenService {
  constructor(private jwtService: JwtService) {
  }

  createToken = async (data: any): Promise<string> => {
    return await this.jwtService.signAsync(data.toJSON(), {
      secret: process.env.TOKEN_KEY,
      expiresIn: "1d"
    });
  };

  createRefreshToken = async (data: any): Promise<string> => {
    return this.jwtService.signAsync(data.toJSON(), {
      secret: process.env.REFRESH_TOKEN_KEY,
      expiresIn: "7d"
    });
  };

  verifyToken = async (data: VerifyTokenInputDto) => {
    const { token } = data;
    if (!token) {
      return false;
    }

    try {
      return await this.jwtService.verifyAsync(token, {
        secret: process.env.TOKEN_KEY
      });
    } catch (e) {

      if (e?.expiredAt) {
        throw new Error("NEED_REFRESH_TOKEN");
      }

      throw new Error("Permesso negato.");
    }

  };

  verifyRefreshToken = async (data: VerifyRefreshTokenInputDto) => {
    const { refreshToken } = data;
    if (!refreshToken) {
      return false;
    }

    try {
      return await this.jwtService.verifyAsync(refreshToken, {
        secret: process.env.REFRESH_TOKEN_KEY
      });
    } catch (e) {
      throw new Error("Permesso negato.");
    }

  };
}
