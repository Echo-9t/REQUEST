import Taro, { getLaunchOptionsSync } from "@tarojs/taro";
import auth from './auth';

export const request = async function (url, data = {}, method = "POST", isToken=true) {
  try {
    let params = getLaunchOptionsSync().query;
    if (params && params.distribution) {
      data.DistributionCode = params.distribution;
      console.log("params :>> ", params);
    }
  } catch (e) {
    console.log("newRequest error :>> ", e);
  }
  const header = {
    platform: process.env.TARO_ENV,
  };
  if (method === "POST") {
    header["content-type"] = "application/json";
  }
  if (isToken) {
    header["Authorization"] = await auth.getToken() ;
  }
  let res = await Taro.request({url, data, method, header});
  Taro.stopPullDownRefresh();
    if (res.data.Code === 401) {
      Taro.showToast({
        title: "登录过期，请重新登录",
        icon: "none",
      });
      auth.clearAuth();
    }
  return res.data;
};
export const get = async function (url, data = {}, isToken=true) {
  return await request(url, data, "GET", isToken);
}
export const post = async function (url, data = {}, isToken=true) {
  return await request(url, data, "POST", isToken);
}
export const put = async function (url, data = {}, isToken=true) {
  return await request(url, data, "PUT", isToken);
}
export const del = async function (url, data = {}, isToken=true) {
  return await request(url, data, "DELETE", isToken);
}

export const upload = async function ( uploadUrl,filePath, fileName, isToken=true) {
  const header = {
    platform: process.env.TARO_ENV
  };
  if (isToken) {
    header["Authorization"] = await auth.getToken() ;
  }
  return Taro.uploadFile({
    url: uploadUrl,
    filePath: filePath,
    fileName: fileName,
    header: header,
    name: fileName,
  })
    .then((res) => {
      return JSON.parse(res.data).Data;
    })
    .catch((err) => {
      console.log("upload err :>> ", err);
      return { Code: -1, Msg: "网络请求失败" };
    });
};

 


