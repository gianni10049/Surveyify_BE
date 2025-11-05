import { Injectable } from "@nestjs/common";

@Injectable()
export class CommonService {
  constructor(
  ) {
  }

  async getVersion(): Promise<string> {
    return "v0.1";
  }

}
