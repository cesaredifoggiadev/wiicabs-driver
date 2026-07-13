import axios from 'axios';
import { getEnvData } from "@/core/helpers";

const getAllChat = async () => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/chat`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};

const createChat = async (rideId: string) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/chat`,
    method: 'post',
    data: {
      rideId,
    },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};
const getAllMessages = async (chatId: string) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/chat/read`,
    method: 'get',
    params: {
      chatId,
    },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};
const createMessage = async (message: string, chatId: string) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/chat/message`,
    method: 'post',
    data: {
      message,
      chatId,
    },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};


const ChatClient = {
  getAllChat,
  getAllMessages,
  createMessage,
  createChat,
};
    // Disallow new properties on our object
  Object.freeze(ChatClient);
  export default ChatClient;