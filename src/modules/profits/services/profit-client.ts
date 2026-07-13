import axios from 'axios';

const getProfits = async () => {
  return axios.request({
    url: `${process.env.VUE_APP_API}/payments/profits`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ sessionStorage.getItem('token') ?? '' }`,
    },
  }).catch((e) => {
    return e.toJSON();
  });
};

const ProfitClient = {
  getProfits,
};
  // Disallow new properties on our object
Object.freeze(ProfitClient);
export default ProfitClient;
