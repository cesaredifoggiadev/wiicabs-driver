import axios from 'axios';
import { getEnvData } from "@/core/helpers";

const authHeaders = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
};

const getAllPayout = async () => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/payouts/user-payout`,
    method: 'get',
    headers: authHeaders,
  }).catch((e) => {
    return e.toJSON();
  });
};

const requestPayout = async () => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/payouts`,
    method: 'post',
    headers: authHeaders,
  }).catch((e) => {
    return e.toJSON();
  });
};



const PayoutClient = {
  getAllPayout,
  requestPayout,
};
  // Disallow new properties on our object
Object.freeze(PayoutClient);
export default PayoutClient;
