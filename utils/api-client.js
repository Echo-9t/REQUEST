import Taro from "@tarojs/taro";
import { upload, post, get, put } from './request';

export const baseUrl = 'https://xiaozhaoxia.a.2009xc.com';
export const loginUrl = baseUrl + '/api/common/Login';
export const wxLoginUrl = baseUrl + '/api/miniapp/Auth/WxLogin'; 
export const uploadUrl = baseUrl + '/api/common/Upload';
export const GetFileUrl = baseUrl + '/api/common/GetFile?id=';
export const CreateQrCodeUrl = baseUrl + '/api/common/CreateQrCode';
class ApiClient {
  constructor() { };
  // Post 请求
  async GetJobList(id, sherchJobTitle) { return await post(baseUrl + '/api/miniapp/Job/GetJobList', { PartnerId: id, JobTitle: sherchJobTitle }, false)};
  async UnbindWeChat() { return await post(baseUrl + '/api/miniapp/Auth/UnbindWeChat') };
  async GetPartners() { return await post(baseUrl + '/api/miniapp/Job/GetPartners',{},false) };
  async WeChatLogin(Code, UserType) { return await post(baseUrl + '/api/miniapp/Auth/WxLogin', { Code, UserType }) };
  async AuthLogin(UserName, Password, UserType) {
    const res = await Taro.login();
    return await post(baseUrl + '/api/miniapp/Auth/Login', { UserName, Password, UserType, Code: res.code })};
  async GetCommissionSummary(CalculateMonthStr) { return await post(baseUrl + '/api/miniapp/Finance/GetCommissionSummary', { CalculateMonthStr })}
  async GetCommissionRecords() { return await post(baseUrl + '/api/miniapp/Finance/GetCommissionRecords') }
  async GetTeamData() { return await post(baseUrl + '/api/miniapp/Statistics/GetTeamData') }
  async GetMyAttendanceRecords(CalculateMonthStr) { return await post(baseUrl + '/api/miniapp/Finance/GetMyAttendanceRecords', { CalculateMonthStr })}
  async GetMyOrders(Page, Limit) { return await post(baseUrl + '/api/miniapp/Order/GetMyOrders', { Page, Limit }) }
  async ApplyAdvancePayment(PartnerId, ApplyAmount, ApplyReason) { return await post(baseUrl + '/api/miniapp/Finance/ApplyAdvancePayment', { PartnerId, ApplyAmount, ApplyReason })}
  async GetMyAdvancePayments(activeKey, Page, Limit) { return await post(baseUrl + '/api/miniapp/Finance/GetMyAdvancePayments', { ApprovalStatus: activeKey, Page, Limit })}
  async GetMyList(Status, Page, Limit) { return await post(baseUrl + '/api/miniapp/Employee/GetMyList', { Status, Page, Limit })}
  async RevokeToken(RefreshToken) { return await post(baseUrl + '/api/miniapp/Auth/RevokeToken', { RefreshToken })}
  async PostOrderApply(formData) 
  {   return await post(baseUrl + '/api/miniapp/Order/Apply', {
      PromotionCode: formData.PromotionCode,
      JobId: formData.JobId,
      EmployeeInfo: {
        EmployeeName: formData.EmployeeInfo.EmployeeName,
        IdCard: formData.EmployeeInfo.IdCard,
        Mobile: formData.EmployeeInfo.Mobile,
        EmergencyContact: formData.EmployeeInfo.EmergencyContact,
        EmergencyMobile: formData.EmployeeInfo.EmergencyMobile,
        ShoolName: formData.EmployeeInfo.ShoolName,
      }
    });
  };


  // put 的请求
  async UpdateTeamName(TeamName) { return await put(baseUrl + '/api/miniapp/Statistics/UpdateTeamName', { TeamName })}
  async UpdateBankInfo(BankCardNo, BankName, BankBranch) { return await put(baseUrl + '/api/miniapp/Auth/UpdateBankInfo', { BankCardNo, BankName, BankBranch }) }
  async UpdateUserInfo({ PhotoId, Name, CellPhone, IdCard, EmergencyContact, EmergencyMobile, OldPassword, NewPassword }) 
  {   return await put(baseUrl + '/api/miniapp/Auth/UpdateUserInfo',
      {
        PhotoId,
        Name,
        CellPhone,
        IdCard,
        EmergencyContact,
        EmergencyMobile,
        OldPassword,
        NewPassword
      })
  }
  // Get 的请求
  async BindAgent(InviteCode) { return await get(baseUrl + '/api/miniapp/Promotion/BindAgent', { InviteCode }) }
  async GetTeamName() { return await get(baseUrl + '/api/miniapp/Statistics/GetTeamName') };
  async CancelAdvancePayment(id) { return await get(baseUrl + '/api/miniapp/Finance/CancelAdvancePayment/' + id) }
  async GetOrderDetail(id) { return await get(baseUrl + '/api/miniapp/Order/GetOrderDetail/' + id,) }
  async GetAttendanceDetai(id) { return await get(baseUrl + '/api/miniapp/Finance/GetAttendanceDetail/' + id,) }
  async GetInviteCode() { return await get(baseUrl + '/api/miniapp/Promotion/GetInviteCode') }
  async CreateQrCode(path) { return await get(baseUrl + '/api/common/CreateQrCode', { path }) }
  async GetUserInfo() { return await get(baseUrl + '/api/miniapp/Auth/GetUserInfo') };
  async GetAllRoles() { return await get(baseUrl + '/api/miniapp/Auth/GetAllRoles'); };
  async GetJobDetails(id) 
  {
    const requestUrl = `${baseUrl + '/api/miniapp/Job/GetJobDetail/'}${id}`;
    return await get(requestUrl, {}, false)
  };

  // upload 上传文件
  async UploadFile(filePath, fileName) { return await upload(baseUrl + '/api/common/Upload', filePath, fileName) }
};

export default new ApiClient();