import { useCallback, useEffect, useState } from 'preact/hooks';

/**
 * What `load` gives, undefined while it loads and null once it failed, and
 * what reads it again. With `every`, it is read again that often, in ms;
 * a read that fails shows as null rather than as an unhandled rejection.
 */
export function useView<T>(
  load: () => Promise<T>,
  every = 0,
): readonly [T | null | undefined, () => void] {
  const [value, setValue] = useState<T | null | undefined>(undefined);
  const reload = useCallback((): void => {
    load().then(
      (next) => {
        setValue(() => next);
      },
      () => {
        setValue(null);
      },
    );
  }, [load]);
  useEffect(() => {
    reload();
    if (every === 0) {
      return undefined;
    }
    const timer = setInterval(reload, every);
    return () => {
      clearInterval(timer);
    };
  }, [reload, every]);
  return [value, reload];
}

/** What `load` gives once the page opens: undefined while it loads, null when it fails. */
export function useLoaded<T>(load: () => Promise<T>): T | null | undefined {
  return useView(load)[0];
}

/** Waits for an operation, then hands on what it gave; a failure shows instead. */
export type Attempt = <T>(operation: Promise<T>, done: (value: T) => void) => void;

/** What the last attempt's failure says, empty once one works, and what makes one. */
export function useAttempt(failed: string): readonly [string, Attempt] {
  const [problem, setProblem] = useState('');
  const attempt = useCallback<Attempt>(
    <T>(operation: Promise<T>, done: (value: T) => void): void => {
      operation.then(
        (value) => {
          setProblem('');
          done(value);
        },
        () => {
          setProblem(failed);
        },
      );
    },
    [failed],
  );
  return [problem, attempt];
}

/** A line that says how the last action went, and what runs one. */
export function useActionStatus(
  failed: string,
): readonly [string, (action: () => Promise<void>, done: string, failure?: string) => void] {
  const [status, setStatus] = useState('');
  const run = (action: () => Promise<void>, done: string, failure = failed): void => {
    action().then(
      () => {
        setStatus(done);
      },
      () => {
        setStatus(failure);
      },
    );
  };
  return [status, run];
}

/**
 * Tells the window whether leaving now would lose an edit, by the question
 * to ask first, and that it would not once the edit is gone.
 */
export function useReportUnsaved(
  dirty: boolean,
  question: string,
  onUnsaved: ((question: string) => void) | undefined,
): void {
  useEffect(() => {
    if (onUnsaved === undefined) {
      return undefined;
    }
    onUnsaved(dirty ? question : '');
    return () => {
      onUnsaved('');
    };
  }, [dirty, question, onUnsaved]);
}

/**
 * Runs an operation whose outcome the window shows by other means, such as
 * state YapYap pushes, so a failure needs no words of its own and must not
 * surface as an unhandled rejection.
 */
export function quietly(operation: Promise<unknown>): void {
  operation.catch(() => undefined);
}
