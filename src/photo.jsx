import React from 'react'

export default function photo() {
    const handleShowAuthModal = () => {
        setShowAuthModal(true);
    };
    const handleCloseModal = () => {
        setShowAuthModal(false);
    };
    const handleWxAuth = async () => {
        if (loading) return;
        setLoading(true);
        try {
            const profileRes = await Taro.getUserProfile({
                desc: "用于完善您的个人资料并完成登录",
                lang: "zh_CN",
            });
            if (!profileRes.userInfo) {
                throw new Error("您取消了授权");
            }
            const { nickName, avatarUrl } = profileRes.userInfo;
            Taro.showLoading({ title: '保存中...', mask: true });
            // 上传头像到服务器
            let photoId = null;
            if (avatarUrl) {
                try {
                    const downloadRes = await Taro.downloadFile({
                        url: avatarUrl
                    });
                    console.log('微信头像下载结果:', downloadRes);
                    if (downloadRes.tempFilePath) {
                        const uploadRes = await ApiClient.UploadFile(downloadRes.tempFilePath, 'file');
                        photoId = uploadRes.Id;
                    } else {
                        throw new Error('下载头像失败，未获取到临时文件路径');
                    }
                } catch (uploadErr) {
                    console.error('头像处理失败:', uploadErr);
                    Taro.showToast({
                        title: '头像上传失败，仅保存昵称',
                        icon: 'none',
                        duration: 2000
                    });
                    // 即使头像上传失败，也继续保存昵称
                }
            }
            // 更新用户信息
            const updateData = { Name: nickName };
            if (photoId) {
                updateData.PhotoId = photoId;
            }
            const response = await ApiClient.UpdateUserInfo(updateData);
            if (response.Code === 200) {
                // 更新 Redux store
                await fetchUserInfo(dispatch);
                Taro.showToast({
                    title: "授权登录成功",
                    icon: "success",
                    duration: 1500,
                });
                handleCloseModal();
            } else {
                throw new Error(response.Msg || '更新用户信息失败');
            }
        } catch (err) {
            console.error("授权失败：", err);
            const errMsg = err.errMsg || err.message || "授权异常，请重试";
            if (errMsg.includes("auth deny") || errMsg.includes("cancel")) {
                Taro.showToast({
                    title: "您取消了授权",
                    icon: "none",
                    duration: 1500,
                });
            } else if (errMsg.includes("TAP gesture")) {
                Taro.showToast({
                    title: "请点击允许授权按钮触发授权",
                    icon: "none",
                    duration: 1500,
                });
            } else {
                Taro.showToast({ title: errMsg, icon: "none", duration: 1500 });
            }
        } finally {
            Taro.hideLoading();
            setLoading(false);
        }
    };
  return (
      <View>
          <Text> 获取用户头像和昵称 </Text> 
          <View>未登录</View>
          <Button className='login-btn' onClick={handleShowAuthModal} openType='getUserProfile'> 点击登录</Button>
          <View className='my-page'>
              {/* 自定义底部授权弹窗 */}
              {showAuthModal && (
                  <View className='auth-modal-wrapper'>
                      <View className='auth-modal-mask' onClick={handleCloseModal}></View>
                      <View className='auth-modal-content'>
                          <View className='auth-title'>微信授权</View>
                          <View className='auth-desc'>
                              为了更好的使用服务，需要您授权微信头像和昵称
                          </View>
                          <View className='auth-btn-group'>
                              <Button
                                  className='auth-btn cancel'
                                  onClick={handleCloseModal}
                                  disabled={loading}
                              >
                                  取消
                              </Button>
                              <Button
                                  className='auth-btn confirm'
                                  onClick={handleWxAuth}
                                  loading={loading}
                                  openType='getUserProfile'
                              >
                                  允许授权
                              </Button>
                          </View>
                      </View>
                  </View>
              )}
          </View>
      </View>
  )
}
