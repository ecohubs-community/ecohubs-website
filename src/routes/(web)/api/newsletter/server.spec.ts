import { describe, it, expect, vi, beforeEach } from 'vitest';

const { subscribeToListmonk, subscribeNewsletterMautic, notifyDiscordError, passesSpamCheck } =
	vi.hoisted(() => ({
		passesSpamCheck: vi.fn(),
		subscribeToListmonk: vi.fn(),
		subscribeNewsletterMautic: vi.fn(),
		notifyDiscordError: vi.fn()
	}));
vi.mock('$lib/server/listmonk', () => ({ subscribeToListmonk }));
vi.mock('$lib/server/mautic', () => ({ subscribeNewsletterMautic }));
vi.mock('$lib/server/turnstile', () => ({ passesSpamCheck, SPAM_CHECK_MESSAGE: 'spam check' }));
vi.mock('$lib/server/discord', () => ({
	notifyDiscordError,
	isConfigGap: () => false
}));

import { POST } from './+server';

// The endpoint rate-limits per address, so each request gets its own.
let ip = 0;
function post(body: string) {
	const request = new Request('http://localhost/api/newsletter', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body
	});
	const event = { request, getClientAddress: () => `10.0.0.${++ip}` };
	return POST(event as unknown as Parameters<typeof POST>[0]);
}

describe('POST /api/newsletter', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		passesSpamCheck.mockResolvedValue(true);
		subscribeToListmonk.mockResolvedValue({ ok: true });
		subscribeNewsletterMautic.mockResolvedValue({ ok: true });
	});

	it('subscribes a normal address to both services', async () => {
		const res = await post(JSON.stringify({ email: 'first.last@gmail.com' }));
		expect(res.status).toBe(200);
		expect(subscribeToListmonk).toHaveBeenCalledWith('first.last@gmail.com');
		expect(subscribeNewsletterMautic).toHaveBeenCalledWith('first.last@gmail.com');
	});

	it('answers a dotted-Gmail bot as a success and sends it nowhere', async () => {
		const res = await post(JSON.stringify({ email: 'n.ic.e.g.u.yh.eati.n.g.ai.r@gmail.com' }));
		expect(res.status).toBe(200);
		expect((await res.json()).success).toBe(true);
		expect(subscribeToListmonk).not.toHaveBeenCalled();
		expect(subscribeNewsletterMautic).not.toHaveBeenCalled();
		expect(notifyDiscordError).not.toHaveBeenCalled();
	});

	it('refuses a signup that fails the spam check and sends it nowhere', async () => {
		passesSpamCheck.mockResolvedValue(false);
		const res = await post(JSON.stringify({ email: 'first.last@gmail.com' }));
		expect(res.status).toBe(400);
		expect(subscribeToListmonk).not.toHaveBeenCalled();
		expect(subscribeNewsletterMautic).not.toHaveBeenCalled();
		expect(notifyDiscordError).not.toHaveBeenCalled();
	});

	it('tells a Microsoft address we cannot reach it, and sends it nowhere', async () => {
		const res = await post(JSON.stringify({ email: 'ana@hotmail.com' }));
		expect(res.status).toBe(400);
		expect((await res.json()).message).toContain('Outlook, Hotmail, Live or MSN');
		expect(subscribeToListmonk).not.toHaveBeenCalled();
		expect(subscribeNewsletterMautic).not.toHaveBeenCalled();
	});

	it('refuses an address with two dots in a row', async () => {
		const res = await post(JSON.stringify({ email: 'two..dots@example.org' }));
		expect(res.status).toBe(400);
		expect(subscribeToListmonk).not.toHaveBeenCalled();
	});

	it.each([['{"email": 123}'], ['not json']])(
		'answers a malformed body (%s) with a 400 and no alert',
		async (body) => {
			const res = await post(body);
			expect(res.status).toBe(400);
			expect(notifyDiscordError).not.toHaveBeenCalled();
		}
	);
});
