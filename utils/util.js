import Taro from '@tarojs/taro';

export function isTabUrl(url){
  let paths = Taro.Current.app.config.tabBar.list.map(x => '/'+x.pagePath);
  let s = paths.filter(x => x.indexOf(url) >= 0 || url.indexOf(x)>=0);
  if(s.length>0){
    return 'switchTab';
  }
  return 'navigate';
}
export function goTo (url) {
  // console.log('goto url', url);
  
  if (url.indexOf('#') >= 0) {
    Taro.navigateToMiniProgram({
      shortLink: url,
    });
    return;
  }else{
    
  }
  if ( isTabUrl(url) === 'switchTab') {
    Taro.switchTab({
      url: url
    });
    return;
  }
  Taro.navigateTo({
    url: url
  });
}