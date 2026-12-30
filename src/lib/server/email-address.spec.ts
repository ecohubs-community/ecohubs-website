import { afterEach, describe, expect, it, vi } from 'vitest';

const { env } = vi.hoisted(() => ({ env: {} as Record<string, string | undefined> }));
vi.mock('$env/dynamic/private', () => ({ env }));

import {
	botSignupLogContext,
	isLikelyBotSignup,
	isUndeliverableEmail,
	isValidEmail
} from './email-address';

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

describe('isUndeliverableEmail', () => {
	afterEach(() => {
		delete env.BLOCK_MICROSOFT_SIGNUPS;
	});

	it.each([
		'ana@outlook.com',
		'ana@Hotmail.com',
		'ana@hotmail.co.uk',
		'ana@outlook.com.br',
		'ana@live.se',
		'ana@msn.com'
	])('flags %s', (email) => {
		expect(isUndeliverableEmail(email)).toBe(true);
	});

	it.each([
		'ana@gmail.com',
		'ana@example.org',
		'outlook.com@example.org',
		'ana@outlook.example.org',
		'ana@myhotmail.com',
		'ana@live.org',
		'not-an-email'
	])('lets %s through', (email) => {
		expect(isUndeliverableEmail(email)).toBe(false);
	});

	it.each([
		['false', false],
		[' False ', false],
		['true', true],
		['', true]
	])('with BLOCK_MICROSOFT_SIGNUPS=%j, blocking is %s', (value, blocked) => {
		env.BLOCK_MICROSOFT_SIGNUPS = value;
		expect(isUndeliverableEmail('ana@hotmail.com')).toBe(blocked);
	});
});
