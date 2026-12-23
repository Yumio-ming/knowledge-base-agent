import { redirect } from 'next/navigation';

// 登录状态在 proxy.ts 里判断：未登录去 /sign-in，已登录去 /dashboard。
// 这里只是兜底，/dashboard 自身仍会校验 session。
export default function Home() {
  redirect('/dashboard');
}