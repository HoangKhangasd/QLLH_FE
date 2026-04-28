import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

const axiosClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor cho Request: Thêm Token vào header trước khi gửi đi
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Nếu chạy ở Client side, bạn có thể lấy token từ cookie/localStorage
    // const token = document.cookie.split('; ').find(row => row.startsWith('token='));
    // if (token) config.headers.Authorization = `Bearer ${token.split('=')[1]}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor cho Response: Xử lý dữ liệu trả về hoặc lỗi tập trung
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Trả về thẳng dữ liệu bên trong để rút ngắn code khi gọi
    return response.data;
  },
  (error) => {
    // Xử lý các lỗi Global (Ví dụ: 401 thì logout, 500 thì báo lỗi hệ thống)
    if (error.response?.status === 401) {
      console.error("Phiên đăng nhập hết hạn");
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}
