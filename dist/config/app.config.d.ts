export type LogLevel = 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace' | 'silent';
export interface AppConfig {
    nodeEnv: 'development' | 'test' | 'production';
    port: number;
    corsOrigins: string[];
    trustProxy: number | false;
    logLevel: LogLevel;
    swaggerEnabled: boolean;
    swaggerUser: string | null;
    swaggerPassword: string | null;
}
export declare function parseBoolean(value: string | undefined, fallback: boolean): boolean;
export declare function loadAppConfig(env: NodeJS.ProcessEnv): AppConfig;
export declare const appConfig: (() => AppConfig) & import("@nestjs/config").ConfigFactoryKeyHost<AppConfig>;
