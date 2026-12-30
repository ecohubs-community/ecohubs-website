import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const { env, notifyDiscordError } = vi.hoisted(() => ({
	env: {} as Record<string, string | undefined>,
	notifyDiscordError: vi.fn()
}));
vi.mock('$env/dynamic/private', () => ({ env }));
vi.mock('$lib/server/discord', () => ({ notifyDiscordError }));

import { passesSpamCheck } from './turnstile';

const fetchMock = vi.fn();
const answer = (body: unknown) => fetchMock.mockResolvedValue(Response.json(body));

describe('passesSpamCheck', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.spyOn(console, 'error').mockImplementation(() => {});
		vi.stubGlobal('fetch', fetchMock);
		env.TURNSTILE_SECRET_KEY = 'secret';
	});
	afterEach(() => {
		vi.unstubAllGlobals();
		vi.restoreAllMocks();
	});

	it('lets everything through when no secret is configured', async () => {
		env.TURNSTILE_SECRET_KEY = undefined;
		expect(await passesSpamCheck(undefined, '10.0.0.1')).toBe(true);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it.each([undefined, null, '', 42, {}, 'x'.repeat(2049)])(
		'refuses a missing or malformed token without asking Cloudflare (case %#)',
		async (token) => {
			expect(await passesSpamCheck(token, '10.0.0.1')).toBe(false);
			expect(fetchMock).not.toHaveBeenCalled();
		}
	);

	it('accepts a token Cloudflare confirms', async () => {
		answer({ success: true });
		expect(await passesSpamCheck('token', '10.0.0.1')).toBe(true);
		const body = fetchMock.mock.calls[0][1].body as URLSearchParams;
		expect(Object.fromEntries(body)).toEqual({
			secret: 'secret',
			response: 'token',
			remoteip: '10.0.0.1'
		});
	});

	it('refuses a bad or reused token without an alert', async () => {
		answer({ success: false, 'error-codes': ['timeout-or-duplicate'] });
		expect(await passesSpamCheck('token', '10.0.0.1')).toBe(false);
		expect(notifyDiscordError).not.toHaveBeenCalled();
	});

	it('refuses and alerts when the secret is wrong', async () => {
		answer({ success: false, 'error-codes': ['invalid-input-secret'] });
		expect(await passesSpamCheck('token', '10.0.0.1')).toBe(false);
		expect(notifyDiscordError).toHaveBeenCalledTimes(1);
	});

	it('refuses and alerts when Cloudflare cannot be reached', async () => {
		fetchMock.mockRejectedValue(new Error('network down'));
		expect(await passesSpamCheck('token', '10.0.0.1')).toBe(false);
		expect(notifyDiscordError).toHaveBeenCalledTimes(1);
	});
});
