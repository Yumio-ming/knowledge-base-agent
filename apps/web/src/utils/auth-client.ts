import { createAuthClient } from 'better-auth/react'; // make sure to import from better-auth/react

// 不传 baseURL：认证接口就在本站的 /api/auth，客户端会使用当前页面的地址。
// BETTER_AUTH_URL 只在服务端可用，这里读不到，也不需要暴露给浏览器。
export const authClient = createAuthClient();