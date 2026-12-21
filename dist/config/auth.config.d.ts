export interface AuthConfig {
    accessSecret: string;
    refreshSecret: string;
    accessTtl: string;
    refreshTtl: string;
}
export declare const authConfig: (() => AuthConfig) & import("@nestjs/config").ConfigFactoryKeyHost<AuthConfig>;
