import { managementApp } from './management.js';

const MANAGEMENT_PORT = process.env.MANAGEMENT_PORT || 8000;
managementApp.listen(MANAGEMENT_PORT, () => {
  console.log(`Management server is running on port ${MANAGEMENT_PORT}`);
});

