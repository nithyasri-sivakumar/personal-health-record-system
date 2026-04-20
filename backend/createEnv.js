const fs = require('fs');
const content = `PORT=5000
JWT_SECRET=healthrecordsecretkey12345
MONGO_URI=mongodb://127.0.0.1:27017/health_records`;
fs.writeFileSync('backend/.env', content);
console.log('.env file created');
