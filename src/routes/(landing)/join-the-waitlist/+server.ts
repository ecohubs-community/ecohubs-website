import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

/**
 * /join-the-waitlist merged into /ecohub-one (Release 2). Permanent redirect
 * that keeps the query string, so UTM tags on old links and QR codes still
 * reach analytics and Mautic. The waitlist form sits in the /ecohub-one hero,
 * so no anchor is needed (it also carries id="waitlist" for links that want one).
 */
export const GET: RequestHandler = ({ url }) => {
	redirect(301, `/ecohub-one${url.search}`);
};
