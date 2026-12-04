import "server-only";
import type { SignupLink } from "@/lib/links";
import { api } from "./api";

// Guests, as the Midnight Party service keeps them: one per KingsChat account, with their KingsPass
// pass (issued once). Guests get no KingsChat message (messageStatus "skipped"). As on the LoveWorld
// Expo, the pass is issued in the name the guest gives (title, first and last name), so it waits
// until they have (detailsNeeded).

export type Guest = {
  id: number;
  reference: string;
  username: string | null;
  name: string | null;
  title: string | null;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  phone: string | null;
  /** True until the guest has given their title, first and last name: their pass waits for them. */
  detailsNeeded: boolean;
  /** The invitation link they registered by, which says which uniform they're shown. Missing from a service without it yet: main. */
  signupLink?: SignupLink;
  /** True once that link is recorded: it never changes after. Missing from a service that doesn't lock it yet. */
  signupLinkRecorded?: boolean;
  avatar: string | null;
  createdAt: string;
  signIns: number;
  passStatus: "pending" | "issued" | "failed";
  passCode: string | null;
  passError: string | null;
  passIssuedAt: string | null;
  messageStatus: "pending" | "sending" | "sent" | "failed" | "skipped";
};

/**
 * The guest's name as the site shows it: the one they gave for their pass (title, first and last
 * name), else their KingsChat name, else @username.
 */
export function guestName(g: Pick<Guest, "name" | "title" | "firstName" | "lastName" | "username" | "detailsNeeded">) {
  const given = g.detailsNeeded ? "" : [g.title, g.firstName, g.lastName].filter(Boolean).join(" ");
  return given || g.name || [g.firstName, g.lastName].filter(Boolean).join(" ") || (g.username ? `@${g.username}` : "Esteemed guest");
}

/**
 * KingsChat's one-time sign-in code → the guest and their access token. The service saves the
 * guest; once they've given their title and name it issues their pass, in the background.
 */
export const signIn = (code: string) =>
  api<{ accessToken: string; expiresIn: number; created: boolean; guest: Guest }>("/auth/kingschat", { method: "POST", body: { code } });

export const getGuest = async (token: string) => (await api<{ guest: Guest }>("/me", { token })).guest;

/** Records the invitation link the guest registered by, and answers with the guest. Only the first is kept. */
export const setSignupLink = async (token: string, link: SignupLink) => (await api<{ guest: Guest }>("/me/link", { method: "PUT", token, body: { link } })).guest;

/**
 * Issues the guest's pass if it isn't out yet and answers with the guest. If the sign-in is still
 * issuing it, the service waits for that first (KingsPass can take up to 20 seconds).
 */
export const ensurePass = async (token: string) => (await api<{ guest: Guest }>("/pass", { method: "POST", token, timeoutMs: 45_000 })).guest;

/**
 * The name the guest's pass is issued in. The service saves it and issues the pass in the
 * background. Refused with ApiError "pass_issued" once the pass is out.
 */
export const saveDetails = async (token: string, details: { title: string; firstName: string; lastName: string }) =>
  (await api<{ guest: Guest }>("/me", { method: "PATCH", token, body: details })).guest;
