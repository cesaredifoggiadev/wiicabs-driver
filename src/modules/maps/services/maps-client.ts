import axios, { AxiosResponse } from 'axios';

const authHeaders = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
};

interface FooterDataRequest {}

interface FooterDataResponse {
    list: any[];
}

export default class MapClient {

    public static getFooterData
        : (data: FooterDataRequest) => AxiosResponse<FooterDataResponse>
        = data => {
            return {
                data: {list: []},
                status: 200,
                statusText: "success",
                headers: {},
                config: {}
              }
        }
}