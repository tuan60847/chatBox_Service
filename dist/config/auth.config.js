"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authConfig = void 0;
const config_1 = require("@nestjs/config");
const MIN_SECRET_LENGTH = 32;
function requireEnv(name) {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Thiếu biến môi trường ${name}`);
    }
    return value;
}
function requireSecret(name) {
    const value = requireEnv(name);
    if (value.length < MIN_SECRET_LENGTH) {
        throw new Error(`${name} phải có ít nhất ${MIN_SECRET_LENGTH} ký tự`);
    }
    return value;
}
exports.authConfig = (0, config_1.registerAs)('auth', () => {
    const accessSecret = requireSecret('JWT_ACCESS_SECRET');
    const refreshSecret = requireSecret('JWT_REFRESH_SECRET');
    if (accessSecret === refreshSecret) {
        throw new Error('JWT_ACCESS_SECRET và JWT_REFRESH_SECRET phải khác nhau');
    }
    return {
        accessSecret,
        refreshSecret,
        accessTtl: requireEnv('JWT_ACCESS_TTL'),
        refreshTtl: requireEnv('JWT_REFRESH_TTL'),
    };
});
//# sourceMappingURL=auth.config.js.map