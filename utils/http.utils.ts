import axios from "axios";

type HttpTypes = {
  additionalHeader?: { "Content-Type"?: string };
};

const http = (config?: HttpTypes) => {
  /*
   * axios config
   * */
  const axiosConfig = {
    baseURL: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    headers: {
      "Content-Type": "application/json",
      ...config?.additionalHeader,
    },
  };

  const instance = axios.create(axiosConfig);

  /*
   * Intercepting request
   * */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  instance.interceptors.request.use((requestConfig: any) => {
    // const token = getToken();
    // if (token) {
    //   const modifiedConfig = {
    //     ...requestConfig,
    //     headers: {
    //       ...requestConfig.headers,
    //       Authorization: `Bearer ${token}`,
    //     },
    //   };
    //   return modifiedConfig;
    // }
    return requestConfig;
  });

  /*
   * Intercepting response
   * */
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      return Promise.reject(error);
    }
  );

  return instance;
};

export default http;
