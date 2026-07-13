import axios from 'axios';
import { getEnvData } from "@/core/helpers";
import { Vehicle } from '@/modules/profile/store/store';
import { Position } from '..';

const authHeaders = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
}

const allRide = async (status: string, page: number) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/ride/auth-rides`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    params: {
      status,
      page,
    }
  }).catch((e) => {
    return e.toJSON();
  });
};

const getSingleRide = async (id: string) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/ride/${id}`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};

const getAcceptanceRide = async (actual: boolean) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/ride/search-ride-not-assigned`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    params: {
      actual
    }
  }).catch((e) => {
    return e.toJSON();
  });
};

const acceptRide = async (id: string, vehicle: string, driver_position: Position) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/ride/set-driver/${id}`,
    method: 'patch',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    data: {
      driver_position,
      vehicle,
    }
  }).catch((e) => {
    return e.toJSON();
  });
};

const cancelRide = async (id: string, vehicle: string, driver_position: Position) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/ride/cancel-ride/${id}`,
    method: 'patch',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    data: {
      driver_position,
      vehicle,
    }
  }).catch((e) => {
    return e.toJSON();
  });
};

const startRide = async (id: string, position?: Position) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/ride/start-ride/${id}`,
    method: 'patch',
    data: {
      place: {
        address: '',
        position
      }
    },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};
const endRide = async (id: string, position?: Position) => {
  return axios.request({
    url: `${getEnvData('VUE_APP_API')}/ride/end-ride/${id}`,
    method: 'patch',
    data: {
      place: {
        address: '',
        position
      }
    },
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};



const RideClient = {
  allRide,
  getSingleRide,
  getAcceptanceRide,
  acceptRide,
  cancelRide,
  startRide,
  endRide
};
  // Disallow new properties on our object
Object.freeze(RideClient);
export default RideClient;
