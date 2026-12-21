import { defineRelations } from 'drizzle-orm';

import * as schemas from './schema';

export const relations = defineRelations(schemas, (r) => ({
  // auth
  user: {
    sessions: r.many.session({
      from: r.user.id,
      to: r.session.id,
    }),
    accounts: r.many.account({
      from: r.user.id,
      to: r.account.id,
    }),
  },
  session: {
    user: r.one.user({
      from: r.session.userId,
      to: r.user.id,
    }),
  },
  account: {
    user: r.one.user({
      from: r.account.userId,
      to: r.user.id,
    }),
  },
  twoFactor: {
    user: r.one.user({
      from: r.twoFactor.userId,
      to: r.user.id,
    }),
  },
}));