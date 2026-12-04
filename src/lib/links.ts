// The site's two invitation links. Its own address is for Regional and Zonal Pastors and staff
// members; /gec-lec is for GEC and LEC. Each guest is shown the uniform for the link they registered
// by, which NMT-API records once and keeps (guests.signup_link).

export type SignupLink = "main" | "gec-lec";

/**
 * Set when someone opens /gec-lec, and forgotten when the main link is opened from outside the site
 * or the guest signs out (src/proxy.ts). The first time the guest opens their pass, right after they
 * register, the site tells the service which link they came by (src/app/pass/page.tsx).
 */
export const LINK_COOKIE = "mp_link";
