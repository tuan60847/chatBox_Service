"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.appConfig = void 0;
exports.parseBoolean = parseBoolean;
exports.loadAppConfig = loadAppConfig;
const config_1 = require("@nestjs/config");
const LOG_LEVELS = [
    'fatal',
    'error',
    'warn',
    'info',
    'debug',
    'trace',
    'silent',
];
function parseNodeEnv(value) {
    if (value === undefined || value === '') {
        return 'development';
    }
    if (value === 'development' || value === 'test' || value === 'production') {
        return value;
    }
    throw new Error(`NODE_ENV không hợp lệ: ${value}`);
}
function parseBoolean(value, fallback) {
    if (value === undefined || value === '') {
        return fallback;
    }
    if (value === 'true') {
        return true;
    }
    if (value === 'false') {
        return false;
    }
    throw new Error(`Giá trị boolean không hợp lệ: ${value}`);
}
function loadAppConfig(env) {
    const nodeEnv = parseNodeEnv(env.NODE_ENV);
    const port = Number(env.PORT ?? 3000);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error(`PORT không hợp lệ: ${env.PORT}`);
    }
    const logLevel = (env.LOG_LEVEL ||
        (nodeEnv === 'development' ? 'debug' : 'info'));
    if (!LOG_LEVELS.includes(logLevel)) {
        throw new Error(`LOG_LEVEL không hợp lệ: ${env.LOG_LEVEL}`);
    }
    const trustProxy = env.TRUST_PROXY ? Number(env.TRUST_PROXY) : false;
    if (trustProxy !== false &&
        (!Number.isInteger(trustProxy) || trustProxy < 0)) {
        throw new Error(`TRUST_PROXY không hợp lệ: ${env.TRUST_PROXY}`);
    }
    const swaggerEnabled = parseBoolean(env.SWAGGER_ENABLED, nodeEnv !== 'production');
    const swaggerUser = env.SWAGGER_USER || null;
    const swaggerPassword = env.SWAGGER_PASSWORD || null;
    if (swaggerEnabled &&
        nodeEnv === 'production' &&
        (!swaggerUser || !swaggerPassword)) {
        throw new Error('Bật Swagger ở production cần SWAGGER_USER và SWAGGER_PASSWORD');
    }
    return {
        nodeEnv,
        port,
        corsOrigins: (env.CORS_ORIGINS ?? '')
            .split(',')
            .map((origin) => origin.trim())
            .filter(Boolean),
        trustProxy,
        logLevel,
        swaggerEnabled,
        swaggerUser,
        swaggerPassword,
    };
}
exports.appConfig = (0, config_1.registerAs)('app', () => loadAppConfig(process.env));
//# sourceMappingURL=app.config.js.map