const crypto = require('crypto');

const jwtSecret = crypto.randomBytes(64).toString('hex');
const refreshSecret = crypto.randomBytes(64).toString('hex');

console.log('JWT_SECRET=', jwtSecret);
console.log('JWT_REFRESH_SECRET=', refreshSecret);
