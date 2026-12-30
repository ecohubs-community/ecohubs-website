import { describe, it, expect, vi, beforeEach } from 'vitest';

const { submitRegistryForm, subscribeToListmonk, passesSpamCheck } = vi.hoisted(() => ({
	submitRegistryForm: vi.fn(),
	subscribeToListmonk: vi.fn(),
	passesSpamCheck: vi.fn()
}));
vi.mock('$lib/server/mautic', () => ({ submitRegistryForm }));
vi.mock('$lib/server/listmonk', () => ({ subscribeToListmonk }));
vi.mock('$lib/server/discord', () => ({ notifyDiscordError: vi.fn(), isConfigGap: () => false }));
vi.mock('$lib/server/turnstile', () => ({ passesSpamCheck, SPAM_CHECK_MESSAGE: 'spam check' }));

import { POST } from './+server';

// The endpoint rate-limits per address, so each request gets its own.
let ip = 0;
function post(step: string, email = 'ana@example.org') {
	const request = new Request('http://localhost/api/waitlist', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ step, fields: { email }, turnstileToken: 'token' })
	});
	const event = { request, getClientAddress: () => `10.0.0.${++ip}` };
	return POST(event as unknown as Parameters<typeof POST>[0]);
}

describe.each(['create', 'update'])('POST /api/waitlist, step %s', (step) => {
	beforeEach(() => {
		vi.clearAllMocks();
		submitRegistryForm.mockResolvedValue({ ok: true });
		subscribeToListmonk.mockResolvedValue({ ok: true });
	});

	it('saves a submission that passes the spam check', async () => {
		passesSpamCheck.mockResolvedValue(true);
		expect((await post(step)).status).toBe(200);
		expect(passesSpamCheck).toHaveBeenCalledWith('token', `10.0.0.${ip}`);
		expect(submitRegistryForm).toHaveBeenCalledTimes(1);
	});

	it('refuses one that does not, and sends it nowhere', async () => {
		passesSpamCheck.mockResolvedValue(false);
		expect((await post(step)).status).toBe(400);
		expect(submitRegistryForm).not.toHaveBeenCalled();
		expect(subscribeToListmonk).not.toHaveBeenCalled();
	});
});

describe('POST /api/waitlist with a Microsoft address', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		passesSpamCheck.mockResolvedValue(true);
		submitRegistryForm.mockResolvedValue({ ok: true });
	});

	it('does not let it join, and says why', async () => {
		const res = await post('create', 'ana@outlook.com');
		expect(res.status).toBe(400);
		expect((await res.json()).message).toContain('Outlook, Hotmail, Live or MSN');
		expect(submitRegistryForm).not.toHaveBeenCalled();
		expect(subscribeToListmonk).not.toHaveBeenCalled();
	});

	it('still saves the profile of someone who joined earlier', async () => {
		expect((await post('update', 'ana@outlook.com')).status).toBe(200);
		expect(submitRegistryForm).toHaveBeenCalledTimes(1);
	});
});
