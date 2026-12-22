/**
 * CurrencyHelper — thin layer over the shared library's currency engine.
 *
 * The coin math (toCP/fromCP/splitEqually/formatCoins) and the per-system
 * write logic (PF2e/SF2e inventory coins, Fallout caps, generic paths) now
 * live in scorpious187s-lib; this module keeps its exported signatures so
 * callers (and external macros) are unaffected.
 */

import { currency, applyCoins } from "./lib.js";

export const { DEFAULT_CONVERSION, toCP, fromCP, splitEqually, formatCoins } = currency;

/**
 * Add coins to an actor's currency (system-agnostic wrapper).
 *
 * @param {Actor}  actor
 * @param {{ cp?:number, sp?:number, ep?:number, gp?:number, pp?:number,
 *           caps?:number, credits?:number, upb?:number }} coins
 */
export async function addCurrencyToActor(actor, coins) {
  if (!actor) return;
  await applyCoins(actor, coins);
}
