import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 100,
  duration: '30s',
};

export default function () {

  const url = 'http://localhost:8080/teacher/profile';

  const params = {
    headers: {
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhbW1AZ21haWwuY29tIiwicm9sZSI6IlRFQUNIRVIiLCJpYXQiOjE3ODIxNTgzMjAsImV4cCI6MTc4MjI0NDcyMH0.99zaoa5KVr_x_pYg_PJw6GgNjVsRlc0A3Mt6Qe7rD_g',
    },
  };

  const res = http.get(url, params);

  check(res, {
    'status is 200': (r) => r.status === 200,
  });

  sleep(1);
}