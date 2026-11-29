import { Button } from "@yumio/ui/components";
import { Input } from "@yumio/ui/shadcn/input";
import { FieldSet, FieldGroup, FieldLabel } from "@yumio/ui/shadcn/field";

export default async function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-4 text-center text-2xl font-bold">Login</h1>
        <FieldSet className="space-y-2">
          <FieldGroup className="gap-2">
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              type="email"
              id="email"
              name="email"
              required
              className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
            />
          </FieldGroup>
          <FieldGroup className="gap-2">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input
              type="password"
              id="password"
              name="password"
              required
              className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"
            />
          </FieldGroup>
          <Button type="submit" className="w-full h-10">
            Login
          </Button>
        </FieldSet>
      </div>
    </div>
  );
}