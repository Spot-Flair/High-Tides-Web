import { useSyncExternalStore } from "react";

/** Calendar days are handled as local `YYYY-MM-DD` strings to avoid time-zone drift. */
export type ISODate = string;

const pad = (n: number) => String(n).padStart(2, "0");
export const toISO = (date: Date): ISODate => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
export const fromISO = (iso: ISODate) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const isISODate = (value: string | null | undefined): value is ISODate =>
  !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && toISO(fromISO(value)) === value;
export const addDays = (iso: ISODate, days: number) => {
  const date = fromISO(iso);
  date.setDate(date.getDate() + days);
  return toISO(date);
};
export const nightsBetween = (from: ISODate, to: ISODate) =>
  Math.round((fromISO(to).getTime() - fromISO(from).getTime()) / 86_400_000);

export const formatDate = (iso: ISODate, month: "short" | "long" = "short") =>
  new Intl.DateTimeFormat("en-US", { month, day: "numeric", year: "numeric" }).format(fromISO(iso));

const subscribe = () => () => {};
const getToday = () => toISO(new Date());
const getServerToday = () => null;

/** Today's date, or `null` while prerendering and hydrating. */
export const useToday = () => useSyncExternalStore<ISODate | null>(subscribe, getToday, getServerToday);
