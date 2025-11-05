import { Injectable } from "@nestjs/common";

@Injectable()
export class UtilsService {

  cleanObject(obj: any) {
    return Object.keys(obj)
      .filter((k) => obj[k] != null)
      .reduce((a, k) => ({ ...a, [k]: obj[k] }), {});
  }

  makeRandomString(length: number) {
    let result = "";
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz123456789";
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * charactersLength)
      );
    }
    return result;
  }

  validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3})|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  validatePassword(password: string) {

    if (password.length < 8) return false;

    return (
      /\d/.test(password) &&
      /[a-z]/g.test(password) &&
      /[A-Z]/g.test(password) &&
      /[-+_!@#$%^&*.,?]/g.test(password)
    );
  }

  measureDistance(lat1: any, lon1: any, lat2: any, lon2: any) {
    // generally used geo measurement function
    const R = 6378.137; // Radius of earth in KM
    const dLat = (lat2 * Math.PI) / 180 - (lat1 * Math.PI) / 180;
    const dLon = (lon2 * Math.PI) / 180 - (lon1 * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return d * 1000; // meters
  }

  offsetCalculation(page: number, limit: number) {
    if (!page) return 0;
    if (!limit) return 0;

    return (page) ? page * limit : 0;
  }

  compare(a: any, b: any, key: string) {
    if (a[key] < b[key]) {
      return -1;
    }
    if (a[key] > b[key]) {
      return 1;
    }
    return 0;
  }

  getDataFromPath(obj: any, path: string) {
    const keys = path.split("/");
    let result = obj;

    for (const key of keys) {
      if (result[key]) {
        result = result[key];
      } else {
        return false;
      }
    }

    return result;
  }

}
