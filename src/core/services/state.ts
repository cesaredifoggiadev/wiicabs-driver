import axios from 'axios';

const getState = async () => {
  return axios({
    url: `${process.env.VUE_APP_API}/phone-prefix`,
    method: 'get',
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

const StateClient = {
  getState,
};
  // Disallow new properties on our object
Object.freeze(StateClient);
export default StateClient;
