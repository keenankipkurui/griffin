import http from 'k6/http';
import { check } from 'k6';
import { Trend } from 'k6/metrics';

let responseTime = new Trend('response_time');

export let options = {
  vus: 100,          // 100 virtual users
  duration: '30s',   // run test for 30 seconds
};

export default function () {
  let res = http.get('https://the-internet.herokuapp.com/login'); // replace with your API endpoint

  // verify response was successful
  check(res, { 'status was 200': (r) => r.status === 200 });

  // record response time
  responseTime.add(res.timings.duration);
}
