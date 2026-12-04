// The site's two invitation links. Its own address is for Regional and Zonal Pastors and staff
// members; /gec-lec is for GEC and LEC. Each guest is shown the uniform for the link they came by,
// which NMT-API keeps (guests.signup_link).

export type SignupLink = "main" | "gec-lec";

/**
 * Set when someone opens /gec-lec (src/proxy.ts). When they open their pass, the site tells the
 * service they came by that link, so it holds for a guest who first registered by the main link too.
 */
export const LINK_COOKIE = "mp_link";
