import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '@/utils/password-rules';

export type AuthMode = 'sign-in' | 'sign-up';
export type FieldName = 'name' | 'email' | 'password';
export type FieldErrors = Partial<Record<FieldName, string>>;

const INVALID_EMAIL = '请输入完整的邮箱地址，例如 name@example.com';
const PASSWORD_TOO_SHORT = `密码至少需要 ${PASSWORD_MIN_LENGTH} 位`;
const PASSWORD_TOO_LONG = `密码最多 ${PASSWORD_MAX_LENGTH} 位`;

export function validate(mode: AuthMode, values: Record<FieldName, string>, isEmailMalformed: boolean): FieldErrors {
  const errors: FieldErrors = {};
  if (mode === 'sign-up' && !values.name) errors.name = '请输入名称';
  if (!values.email && !isEmailMalformed) errors.email = '请输入邮箱';
  else if (isEmailMalformed) errors.email = INVALID_EMAIL;
  if (!values.password) errors.password = '请输入密码';
  // 登录时不检查长度，密码对不对只由服务端判断
  else if (mode === 'sign-up' && values.password.length < PASSWORD_MIN_LENGTH) errors.password = PASSWORD_TOO_SHORT;
  else if (mode === 'sign-up' && values.password.length > PASSWORD_MAX_LENGTH) errors.password = PASSWORD_TOO_LONG;
  return errors;
}

/** 把 Better Auth 的返回转成界面提示。没有对应字段的错误放在 form。 */
export function describeAuthError(
  mode: AuthMode,
  error: { status?: number; code?: string },
): { fields?: FieldErrors; form?: string } {
  const code = error.code ?? '';
  if (error.status === 429) return { form: '尝试次数太多，请稍等一会儿再试。' };
  if (code === 'INVALID_EMAIL') return { fields: { email: INVALID_EMAIL } };
  if (mode === 'sign-in' && error.status === 401) return { form: '邮箱或密码不正确' };
  if (code.startsWith('USER_ALREADY_EXISTS')) return { fields: { email: '这个邮箱已经注册过，可以直接登录' } };
  if (code === 'PASSWORD_TOO_SHORT') return { fields: { password: PASSWORD_TOO_SHORT } };
  if (code === 'PASSWORD_TOO_LONG') return { fields: { password: PASSWORD_TOO_LONG } };
  return { form: `暂时无法${mode === 'sign-in' ? '登录' : '创建账户'}，请检查网络后重试。` };
}