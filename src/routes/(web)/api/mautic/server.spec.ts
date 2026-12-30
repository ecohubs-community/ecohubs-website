import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const { notifyDiscordError, passesSpamCheck } = vi.hoisted(() => ({
	notifyDiscordError: vi.fn(),
	passesSpamCheck: vi.fn()
}));
vi.mock('$lib/server/discord', () => ({ notifyDiscordError }));
vi.mock('$lib/server/turnstile', () => ({ passesSpamCheck, SPAM_CHECK_MESSAGE: 'spam check' }));

import { POST } from './+server';

const fetchMock = vi.fn();

// The endpoint rate-limits per address, so each request gets its own.
let ip = 0;
function post(body: unknown) {
	const request = new Request('http://localhost/api/mautic', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});
	const event = { request, getClientAddress: () => `10.0.0.${++ip}` };
	return POST(event as unknown as Parameters<typeof POST>[0]);
}

const valid = { form: 'resilience-assessment', fields: { email: 'ana@example.org' } };

/** Headers of the one request sent to Mautic. */
function sentHeaders(): Record<string, string> {
	expect(fetchMock).toHaveBeenCalledTimes(1);
	return fetchMock.mock.calls[0][1].headers;
}

describe('POST /api/mautic', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		passesSpamCheck.mockResolvedValue(true);
		fetchMock.mockImplementation(async () => new Response('', { status: 200 }));
		vi.stubGlobal('fetch', fetchMock);
	});
	afterEach(() => vi.unstubAllGlobals());

	it('forwards a valid submission with the tracked contact id', async () => {
		const res = await post({ ...valid, mtcId: '10027' });
		expect(res.status).toBe(200);
		expect(sentHeaders().Cookie).toBe('mtc_id=10027');
	});

	it('refuses a submission that fails the spam check and sends it nowhere', async () => {
		passesSpamCheck.mockResolvedValue(false);
		const res = await post(valid);
		expect(res.status).toBe(400);
		expect(fetchMock).not.toHaveBeenCalled();
		expect(notifyDiscordError).not.toHaveBeenCalled();
	});

	it.each(['__proto__', 'constructor', 'toString', 'nope', 1, null, ['waitlist']])(
		'answers an unknown form (%j) with a 400 and no alert',
		async (form) => {
			const res = await post({ ...valid, form });
			expect(res.status).toBe(400);
			expect(fetchMock).not.toHaveBeenCalled();
			expect(notifyDiscordError).not.toHaveBeenCalled();
		}
	);

	it.each(['1\r\nX-Injected: yes', '1\n', '1; mautic_device_id=abc', 'abc', '0', '-1'])(
		'drops a contact id that is not a plain number (%j) and still submits',
		async (mtcId) => {
			const res = await post({ ...valid, mtcId });
			expect(res.status).toBe(200);
			expect(sentHeaders()).not.toHaveProperty('Cookie');
			expect(notifyDiscordError).not.toHaveBeenCalled();
		}
	);
});
