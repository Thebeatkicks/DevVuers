import { describe, expect, it } from 'vitest';
import { randomBytes } from 'node:crypto';
import { seedPasswords } from './seed-passwords.js';

const secret = () => randomBytes(24).toString('hex');

describe('Seedkonton i staging och lokalt', () => {
  it('behåller lokala inloggningar även när Compose seedar vid start', () => {
    const local = seedPasswords({ SEED_ON_START: '1' });
    expect(local.editor).toBe('hemligt123');
    expect(local.member).toBe(local.editor);
  });

  it.each([{ CONTAINER_APP_NAME: 'utpost-staging' }, { UTPOST_ENV: 'staging' }])(
    'vägrar lokal fallback, delat lösenord och ofullständig konfiguration i %o', (env) => {
      const password = secret();
      expect(() => seedPasswords(env)).toThrow(/seedlösenord/);
      expect(() => seedPasswords({ ...env, SEED_EDITOR_PASSWORD: password })).toThrow(/seedlösenord/);
      expect(() => seedPasswords({ ...env, SEED_EDITOR_PASSWORD: password, SEED_MEMBER_PASSWORD: password })).toThrow(/seedlösenord/);
    },
  );

  it('skiljer redaktören, demomedlemmen och övriga profiler åt', () => {
    const env = { UTPOST_ENV: 'staging', SEED_EDITOR_PASSWORD: secret(), SEED_MEMBER_PASSWORD: secret() };
    const values = seedPasswords(env);
    expect(values.editor).toBe(env.SEED_EDITOR_PASSWORD);
    expect(values.member).toBe(env.SEED_MEMBER_PASSWORD);
    expect(values.generated).not.toBe(seedPasswords(env).generated);
    expect(new Set(Object.values(values)).size).toBe(3);
  });
});
