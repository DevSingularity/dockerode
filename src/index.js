import { managementApp } from './management.js';
import { proxyApp } from './proxy.js';

const MANAGEMENT_PORT = process.env.MANAGEMENT_PORT || 8000;
managementApp.listen(MANAGEMENT_PORT, () => {
  console.log(`Management server is running on port ${MANAGEMENT_PORT}`);
});
proxyApp.listen(80, () => {
  console.log(`Reverse proxy server is running on port 80`);
});

