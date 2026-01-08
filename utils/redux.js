import { request } from '@utils/request';
import throttle from 'lodash/throttle';
// import { wxInfoUrl as configsUrl } from './apis';

const throttledRequests = new Map();

const action = (url, req, method, type, dispatch)=>{
  return request(url, req, method, type, dispatch).then(rsp => {
    return rsp;
  });
};
export function createAction (options) {
  let { url, req, method, type } = options;
  //配置信息 不常变， 节流2分鐘， 其他接口30秒
  let timeout = 1000 * 10;
  // if(url==configsUrl){
  //   timeout = 1000 * 60 * 30;
  // }
  if(options.force){
    timeout = 0;
  }
  return (dispatch) => {
    const paramsKey = JSON.stringify({ url, req, method });
    let throttledRequest = throttledRequests.get(paramsKey);

    if (!throttledRequest) {
      throttledRequest = throttle(action, timeout, {leading:true, trailing: false });
      throttledRequests.set(paramsKey, throttledRequest);
    }
    
    return throttledRequest(url, req, method, type, dispatch).then(rsp => {
      if (rsp.Code == 200) {
        dispatch({ type, payload: rsp.Data });
      }
      return rsp;
    });
  };
}
