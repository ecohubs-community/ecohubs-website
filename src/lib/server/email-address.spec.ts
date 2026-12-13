import { describe, expect, it } from 'vitest';
import { isLikelyBotSignup, isValidEmail } from './email-address';

describe('isValidEmail', () => {
	it.each(['someone@gmail.com', 'first.last@example.org', 'a+tag@sub.example.co.uk'])(
		'accepts %s',
		(email) => {
			expect(isValidEmail(email)).toBe(true);
		}
	);

	it.each([
		'two..dots@gmail.com',
		'.leading@gmail.com',
		'trailing.@gmail.com',
		'no-at-sign.com',
		'spaces in@gmail.com',
		'someone@nodot',
		''
	])('rejects %s', (email) => {
		expect(isValidEmail(email)).toBe(false);
	});
});

describe('isLikelyBotSignup', () => {
	it.each([
		'j.eri..m.o.r.itz@gmail.com',
		'le.n.na.r.d..me.s.selken@gmail.com',
		'n.ic.e.g.u.yh.eati.n.g.ai.r@gmail.com',
		'ro.ber.t.s.te.yxcr.ic.ha.rd@gmail.com',
		'a.b.c.d.e@GoogleMail.com'
	])('flags %s', (email) => {
		expect(isLikelyBotSignup(email)).toBe(true);
	});

	it.each([
		'jerimoritz@gmail.com',
		'first.last@gmail.com',
		'first.middle.last@gmail.com',
		'a.b.c.d@gmail.com',
		'n.ic.e.g.u.yh.eati.n.g.ai.r@example.org',
		'not-an-email'
	])('lets %s through', (email) => {
		expect(isLikelyBotSignup(email)).toBe(false);
	});
});
