import axios from 'axios';
import { Area, PayloadCreateDriver, Vehicle } from '../store/store';
import { IResponse, WiFile } from '@/core/interfaces';
import { Place } from '@/modules/rides/index';

const getAllBrands = async (value?: string) => {
  return axios({
    url: `${process.env.VUE_APP_API}/brands`,
    method: 'get',
    params: {
      brand: value,
    },
    headers: {
      'Content-Type': 'application/json',
    },
  }).catch((error) => console.log(error.toJSON()));
};

const getAllModels = async (brand: string) => {
  return axios({
    url: `${process.env.VUE_APP_API}/vehicle/model`,
    params: { brand: brand },
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

const getAllVehicles = async () => {
  return axios({
    url: `${process.env.VUE_APP_API}/vehicles/get-auth-vehicle`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ` + sessionStorage.getItem('token') ?? '',
    },
  });
};

const createBrand = async (data: any) => {
  return axios({
    url: `${process.env.VUE_APP_API}/vehicle/brand`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ` + sessionStorage.getItem('token') ?? '',
    },
    data,
  });
};

const createVehicle = async (data: Vehicle) => {
  return axios({
    url: `${process.env.VUE_APP_API}/vehicles/`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ` + sessionStorage.getItem('token') ?? '',
    },
    data,
  });
};

const updateVehicle = async (data: Vehicle, id: string): Promise<IResponse> => {
  return axios({
    url: `${process.env.VUE_APP_API}/vehicles/auth-vehicle/${id}`,
    method: 'patch',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ` + sessionStorage.getItem('token') ?? '',
    },
    data,
  });
};

const deleteAuthVehicle = async (id: string) => {
  return axios({
    url: `${process.env.VUE_APP_API}/vehicles/auth-vehicle/${id}`,
    method: 'delete',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ` + sessionStorage.getItem('token') ?? '',
    },
  });
};

const profilePic = async (data: WiFile) => {
  return axios.request({
    url: `${process.env.VUE_APP_API}/users/profile-pic`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    data,
  }).catch((e) => {
    return e.toJSON();
  });
};

const createUserDriver = async () => {
  return axios.request({
    url: `${process.env.VUE_APP_API}/drivers`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};
const updateDriverDocument = async (data: any) => {
  return axios.request({
    url: `${process.env.VUE_APP_API}/drivers/update-driver-documents`,
    method: 'patch',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    data,
  }).catch((e) => {
    return e.toJSON();
  });
};
const updateDriverIban = async (iban: string) => {
  return axios.request({
    url: `${process.env.VUE_APP_API}/drivers/update-iban`,
    method: 'patch',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    data: { iban },
  }).catch((e) => {
    return e.toJSON();
  });
};

const sendPosition = async (data: Place) => {
  return axios.request({
    url: `${process.env.VUE_APP_API}/drivers/send-position`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    data: {
      place: data
    },
  }).catch((e) => {
    return e.toJSON();
  });
};

const sendArea = async (data: Area) => {
  return axios.request({
    url: `${process.env.VUE_APP_API}/drivers/send-area`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
    data,
  }).catch((e) => {
    return e.toJSON();
  });
};

const toggleUserOnline = async () => {
  // TODO: Change users to drivers whene the BE are completed the task
  return axios.request({
    url: `${process.env.VUE_APP_API}/users/toggle-online`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};

const reports = async () => {
  return axios.request({
    url: `${process.env.VUE_APP_API}/drivers/reports`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};

const DriverClient = {
  getAllBrands,
  getAllModels,
  createBrand,
  deleteAuthVehicle,
  createVehicle,
  updateVehicle,
  profilePic,
  createUserDriver,
  sendPosition,
  sendArea,
  toggleUserOnline,
  updateDriverDocument,
  getAllVehicles,
  updateDriverIban,
  reports
};
  // Disallow new properties on our object
Object.freeze(DriverClient);
export default DriverClient;
