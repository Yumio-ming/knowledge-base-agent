'use client';

import { EyeIcon } from '@phosphor-icons/react/dist/csr/Eye';
import { EyeSlashIcon } from '@phosphor-icons/react/dist/csr/EyeSlash';
import { Button } from '@yumio/ui/components';
import { Field, FieldDescription, FieldError, FieldLabel } from '@yumio/ui/shadcn/field';
import { Input } from '@yumio/ui/shadcn/input';
import { ComponentProps, FormEvent, ReactNode, useRef, useState } from 'react';

import { authClient } from '@/utils/auth-client';
import { PASSWORD_MIN_LENGTH } from '@/utils/password-rules';
import { safeReturnPath } from '@/utils/return-path';

import { type AuthMode, describeAuthError, type FieldErrors, type FieldName, validate } from '../_lib/auth-errors';

const REQUEST_TIMEOUT = 15_000;
const FORM_ERROR_ID = 'auth-form-error';

const copy = {
  'sign-in': {
    title: '登录',
    submit: '登录',
    pending: '正在登录…',
    question: '还没有账户？',
    switchTo: '创建账户',
  },
  'sign-up': {
    title: '创建账户',
    submit: '创建账户',
    pending: '正在创建…',
    question: '已经有账户？',
    switchTo: '登录',
  },
} satisfies Record<AuthMode, Record<string, string>>;

function AuthField({
  name,
  label,
  error,
  hint,
  describedBy,
  trailing,
  ...inputProps
}: Omit<ComponentProps<typeof Input>, 'name'> & {
  name: FieldName;
  label: string;
  error?: string;
  hint?: string;
  describedBy?: string;
  trailing?: ReactNode;
}) {
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  const description = [hint && hintId, error && errorId, describedBy].filter(Boolean).join(' ');

  return (
    <Field className="gap-1.5">
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <div className="relative">
        <Input
          id={name}
          name={name}
          aria-required
          aria-invalid={error ? true : undefined}
          aria-describedby={description || undefined}
          className={`h-11 px-3 ${trailing ? 'pr-12 [&::-ms-reveal]:hidden' : ''}`}
          {...inputProps}
        />
        {trailing}
      </div>
      {hint && (
        <FieldDescription id={hintId} className="mt-0! text-[13px]">
          {hint}
        </FieldDescription>
      )}
      <FieldError id={errorId} className="text-[13px]">
        {error}
      </FieldError>
    </Field>
  );
}

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>('sign-in');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string>();
  const [isPending, setIsPending] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  // state 要等下一次渲染才生效，挡不住同一瞬间的第二次提交
  const isSubmitting = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const text = copy[mode];

  const inputOf = (name: FieldName) => formRef.current?.querySelector<HTMLInputElement>(`#${name}`);

  const showFieldErrors = (errors: FieldErrors) => {
    setFieldErrors(errors);
    const first = (['name', 'email', 'password'] as const).find((name) => errors[name]);
    if (first) inputOf(first)?.focus();
  };

  const clearError = (name: FieldName) => {
    setFormError(undefined);
    setFieldErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));
  };

  const switchMode = () => {
    if (isSubmitting.current) return;
    setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in');
    setFieldErrors({});
    setFormError(undefined);
    setIsPasswordVisible(false);
  };

  const request = async (values: Record<FieldName, string>) => {
    const { name, email, password } = values;
    const fetchOptions = { timeout: REQUEST_TIMEOUT };
    try {
      const { error } =
        mode === 'sign-in'
          ? await authClient.signIn.email({ email, password, fetchOptions })
          : await authClient.signUp.email({ name, email, password, fetchOptions });
      return error;
    } catch {
      // 断网或超时没有 HTTP 状态
      return {};
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting.current) return;

    // 直接读表单，浏览器自动填充的内容也能拿到
    const data = new FormData(event.currentTarget);
    const read = (name: FieldName) => String(data.get(name) ?? '');
    const values = { name: read('name').trim(), email: read('email').trim(), password: read('password') };

    setFormError(undefined);
    const errors = validate(mode, values, inputOf('email')?.validity.typeMismatch ?? false);
    showFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    isSubmitting.current = true;
    setIsPending(true);
    const error = await request(values);

    if (!error) {
      // 整页跳转，让服务端带着新的 cookie 重新校验；成功后保持“正在登录”直到离开
      window.location.replace(safeReturnPath(new URLSearchParams(window.location.search).get('next')));
      return;
    }

    isSubmitting.current = false;
    setIsPending(false);
    const { fields, form } = describeAuthError(mode, error);
    if (fields) showFieldErrors(fields);
    if (form) {
      setFormError(form);
      if (mode === 'sign-in' && 'status' in error && error.status === 401) inputOf('password')?.focus();
    }
  };

  return (
    <>
      <h1 className="mt-7 text-title font-bold">{text.title}</h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {text.question}
        <button
          type="button"
          onClick={switchMode}
          className="rounded-sm py-1 text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          {text.switchTo}
        </button>
      </p>
      {/* method=post：脚本加载完之前就提交时，密码也不会出现在地址栏 */}
      <form ref={formRef} method="post" noValidate onSubmit={onSubmit} className="mt-7 flex flex-col gap-5">
        {mode === 'sign-up' && (
          <AuthField
            key="name"
            name="name"
            label="名称"
            type="text"
            autoComplete="name"
            error={fieldErrors.name}
            onChange={() => clearError('name')}
          />
        )}
        <AuthField
          key="email"
          name="email"
          label="邮箱"
          type="email"
          autoComplete="email"
          error={fieldErrors.email}
          onChange={() => clearError('email')}
        />
        <AuthField
          // 换模式时重建输入框，不把登录密码带进注册
          key={`password-${mode}`}
          name="password"
          label="密码"
          type={isPasswordVisible ? 'text' : 'password'}
          autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
          autoCapitalize="none"
          spellCheck={false}
          hint={mode === 'sign-up' ? `至少 ${PASSWORD_MIN_LENGTH} 位` : undefined}
          error={fieldErrors.password}
          describedBy={formError ? FORM_ERROR_ID : undefined}
          onChange={() => clearError('password')}
          trailing={
            <button
              type="button"
              aria-label={isPasswordVisible ? '隐藏密码' : '显示密码'}
              aria-controls="password"
              onClick={() => setIsPasswordVisible((visible) => !visible)}
              className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              {isPasswordVisible ? <EyeSlashIcon size={18} aria-hidden /> : <EyeIcon size={18} aria-hidden />}
            </button>
          }
        />
        <FieldError id={FORM_ERROR_ID}>{formError}</FieldError>
        {/* 用 aria-disabled 而不是 disabled，提交时键盘焦点不会丢 */}
        <Button type="submit" aria-disabled={isPending} className="h-11 w-full aria-disabled:opacity-60">
          {isPending ? text.pending : text.submit}
        </Button>
      </form>
    </>
  );
}