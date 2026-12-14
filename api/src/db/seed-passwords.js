import { randomBytes } from 'node:crypto';

// Compose och Azure seedar båda vid start. Azure sätter även CONTAINER_APP_NAME.
export function seedPasswords(env = process.env) {
  if (!env.CONTAINER_APP_NAME && !env.UTPOST_ENV) {
    const local = 'hemligt123';
    return { editor: local, member: local, generated: local };
  }

  const editor = env.SEED_EDITOR_PASSWORD;
  const member = env.SEED_MEMBER_PASSWORD;
  if (!editor || !member || editor.trim().length < 24 || member.trim().length < 24 || editor === member) {
    throw new Error('Staging kräver två olika seedlösenord på minst 24 tecken.');
  }

  // Övriga profiler behövs för turerna, men ingen behöver logga in som dem.
  return { editor, member, generated: randomBytes(32).toString('hex') };
}
