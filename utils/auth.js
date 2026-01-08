import Taro from "@tarojs/taro";
import { wxLoginUrl } from "@utils/api-client.js";


const AUTH_KEY='AUTH'
class Auth {
  constructor() {

    this.authInfo = Taro.getStorageSync(AUTH_KEY) || null;
  }
  isLogin() {
    if (!this.authInfo || this.authInfo.access_token === null) return false;
    return true;
  }
  getAuth() {
    return this.authInfo;
  }
  updateAuth(authInfo) {
    console.log("----------authInfo authInfo authInfo-----------", authInfo);
    this.authInfo = authInfo;
    if (authInfo) {
      Taro.setStorageSync(AUTH_KEY, authInfo);
    } else {
      Taro.removeStorageSync(AUTH_KEY);
    }
  }
  clearAuth() {
    this.authInfo = null;
    Taro.removeStorageSync(AUTH_KEY);
  }
  getRefreshToken() {
    return this.authInfo?.refresh_token || null;
  }

  async refresh(UserType) {
    console.log('UserType -------------------- UserType', UserType);
    let res = await Taro.login();
    console.log('获取微信code ---------------', res);
    if (!res || res.code == null) {
      return;
    }
   return await Taro.request({
      url: wxLoginUrl,
      method: "POST",
      header: {
        platform: process.env.TARO_ENV,
        "Content-Type": "application/json",
      },
      data: { Code: res.code ,UserType},
    }).then((_res) => {
      if (_res.statusCode === 200 && _res.data.Code === 200) {
        this.updateAuth(_res.data.Data);
        return _res.data.Data;
      }
      return null;
    });
  }

  async getToken() {
    console.log("----------auth.getToken auth.getToken auth.getToken-----------"); 
    if (!this.isLogin()) {
      await this.refresh();
    }
    const _token = this.getAuth();
    try {
      if (_token) {
        return _token.token_type + " " + _token.access_token;
      }
    } catch (e) {
      return "";
    }
    return "";
  }
}
const auth = new Auth();
export default auth;
