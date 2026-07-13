import axios from 'axios';
import { getEnvData } from "@/core/helpers";

const getAllNotification = async () => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/notifications`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};
const readAllNotification = async () => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/notifications/read-all`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};


const NotificationClient = {
  getAllNotification,
  readAllNotification
};
    // Disallow new properties on our object
  Object.freeze(NotificationClient);
  export default NotificationClient;