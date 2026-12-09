/** Checks one argument of an IPC call. */
export type ArgumentCheck = (value: unknown) => boolean;

/** Checks the whole payload of an IPC call. */
export type PayloadCheck = (args: readonly unknown[]) => boolean;

export const isString = (value: unknown): value is string => typeof value === 'string';

export const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean';

/** For operations that take no arguments. */
export const noArguments: PayloadCheck = (args) => args.length === 0;

/**
 * For operations that take these arguments in order and nothing more. A
 * missing trailing argument counts as `undefined`.
 */
export const argumentsOf =
  (...checks: readonly ArgumentCheck[]): PayloadCheck =>
  (args) =>
    args.length <= checks.length && checks.every((check, index) => check(args[index]));

/** A check that tells TypeScript what the argument is once it passes. */
export type Guard<T> = (value: unknown) => value is T;

type Proven<G extends readonly Guard<unknown>[]> = {
  -readonly [K in keyof G]: G[K] extends Guard<infer T> ? T : never;
};

/** An IPC operation: its channel, the payload it accepts, and what handles it. */
export interface Operation<C, R> {
  readonly channel: string;
  readonly accepts: PayloadCheck;
  readonly handle: (call: C, ...args: unknown[]) => R;
}

/**
 * An operation whose handler gets its arguments as `checks` proved them,
 * so it needs no casts (#831). They are the checks `accepts` runs, on the
 * very arguments the handler then gets.
 */
export function operation<const G extends readonly Guard<unknown>[], C, R>(
  channel: string,
  checks: G,
  handle: (call: C, ...args: Proven<G>) => R,
): Operation<C, R> {
  return {
    channel,
    accepts: argumentsOf(...checks),
    handle: (call, ...args) => handle(call, ...(args as unknown as Proven<G>)),
  };
}
