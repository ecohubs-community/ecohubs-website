import { describe, expect, it } from 'vitest';
import { botSignupLogContext, isLikelyBotSignup, isValidEmail } from './email-address';

describe('isValidEmail', () => {
	it.each([
		'someone@gmail.com',
		'first.last@example.org',
		'a+tag@sub.example.co.uk',
		"o'brien@example.com",
		'josé@example.com',
		'user@münchen.de',
		'a&b@example.com',
		'user@example.xn--p1ai'
	])('accepts %s', (email) => {
		expect(isValidEmail(email)).toBe(true);
	});

	it.each([
		'two..dots@gmail.com',
		'.leading@gmail.com',
		'trailing.@gmail.com',
		'someone@.gmail.com',
		'someone@gmail..com',
		'no-at-sign.com',
		'spaces in@gmail.com',
		'someone@nodot',
		''
	])('rejects %s', (email) => {
		expect(isValidEmail(email)).toBe(false);
	});
});

describe('isLikelyBotSignup', () => {
	// Every one of these reached Mautic or Listmonk before the filter existed.
	it.each([
		'j.eri..m.o.r.itz@gmail.com',
		'le.n.na.r.d..me.s.selken@gmail.com',
		'n.ic.e.g.u.yh.eati.n.g.ai.r@gmail.com',
		'ro.ber.t.s.te.yxcr.ic.ha.rd@gmail.com',
		'se.an.d.h.koo@gmail.com',
		'ac.ejacux.1.5.0@gmail.com',
		'g.od.e.jo.z.u.ga.6.1@gmail.com',
		'pat.r.i.c.k.r.ent.i.an@gmail.com',
		'a.b.c.d.e@GoogleMail.com'
	])('flags %s', (email) => {
		expect(isLikelyBotSignup(email)).toBe(true);
	});

	it.each([
		'jerimoritz@gmail.com',
		'first.last@gmail.com',
		'first.middle.last@gmail.com',
		'a.b.c.d@gmail.com',
		'juan.carlos.de.la.cruz@gmail.com',
		'mary.jane.van.der.berg@gmail.com',
		'maria.de.la.o.cruz@gmail.com',
		'first.last+e.c.o.h.u.b.s@gmail.com',
		'n.ic.e.g.u.yh.eati.n.g.ai.r@example.org',
		'not-an-email'
	])('lets %s through', (email) => {
		expect(isLikelyBotSignup(email)).toBe(false);
	});
});

describe('botSignupLogContext', () => {
	it('gives the domain and dot count, not the address', () => {
		expect(botSignupLogContext('n.ic.e.g.u.yh.eati.n.g.ai.r@Gmail.com')).toEqual({
			domain: 'gmail.com',
			dots: 10
		});
	});
});
