import type { JSX, TargetedInputEvent } from 'preact';
import { useState } from 'preact/hooks';
import type {
  ChromeApi,
  ProxyLoginAnswer,
  ProxyLoginRequest,
} from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import { useEscapeToClose } from '../shared/escape.ts';
import { useActionStatus, useLoaded } from '../shared/hooks.ts';

const text = en.proxyLogin;

function Field(props: {
  readonly id: string;
  readonly label: string;
  readonly type: 'text' | 'password';
  readonly autocomplete: 'username' | 'current-password';
  readonly value: string;
  readonly onChange: (value: string) => void;
}): JSX.Element {
  const common = {
    id: props.id,
    autocomplete: props.autocomplete,
    spellcheck: false,
    value: props.value,
    onInput: (event: TargetedInputEvent<HTMLInputElement>) => {
      props.onChange(event.currentTarget.value);
    },
  };
  return (
    <div class="field">
      <label htmlFor={props.id}>{props.label}</label>
      {props.type === 'password' ? (
        <input type="password" {...common} />
      ) : (
        <input type="text" {...common} />
      )}
    </div>
  );
}

function Remember(props: {
  readonly allowed: boolean;
  readonly checked: boolean;
  readonly onChange: (checked: boolean) => void;
}): JSX.Element {
  return (
    <div class="field">
      <label>
        <input
          type="checkbox"
          checked={props.checked}
          disabled={!props.allowed}
          aria-describedby="remember-hint"
          onChange={(event) => {
            props.onChange(event.currentTarget.checked);
          }}
        />
        {text.remember}
      </label>
      <p id="remember-hint" class="hint">
        {props.allowed ? text.rememberHint : text.cannotRemember}
      </p>
    </div>
  );
}

/** Cancel and Sign In, and why the last answer did not go through, if it did not. */
function Actions(props: {
  readonly status: string;
  readonly onAnswer: (credentials: null) => void;
  readonly canSignIn: boolean;
}) {
  return (
    <>
      {props.status === '' ? null : <p role="alert">{props.status}</p>}
      <div class="actions">
        <button
          type="button"
          onClick={() => {
            props.onAnswer(null);
          }}
        >
          {en.common.cancel}
        </button>
        <button type="submit" disabled={!props.canSignIn}>
          {text.signIn}
        </button>
      </div>
    </>
  );
}

/**
 * Answers the request. YapYap closes the window once it has the answer, so
 * only a failure has anything to say.
 */
function useAnswer(api: ChromeApi) {
  const [status, run] = useActionStatus(en.common.failed);
  const answer = (credentials: ProxyLoginAnswer | null): void => {
    run(() => api.proxyLogin.answer(credentials), '');
  };
  return [status, answer] as const;
}

interface FormProps {
  readonly api: ChromeApi;
  readonly request: ProxyLoginRequest;
}

function Form({ api, request }: FormProps): JSX.Element {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [status, answer] = useAnswer(api);
  const submit = (event: SubmitEvent): void => {
    event.preventDefault();
    answer({ username, password, remember: remember && request.canRemember });
  };
  return (
    <form onSubmit={submit}>
      <p>{text.asks({ host: `${request.host}:${String(request.port)}` })}</p>
      {request.failed ? <p role="alert">{text.failed}</p> : null}
      <Field
        id="username"
        label={text.username}
        type="text"
        autocomplete="username"
        value={username}
        onChange={setUsername}
      />
      <Field
        id="password"
        label={text.password}
        type="password"
        autocomplete="current-password"
        value={password}
        onChange={setPassword}
      />
      <Remember allowed={request.canRemember} checked={remember} onChange={setRemember} />
      <Actions status={status} onAnswer={answer} canSignIn={username !== ''} />
    </form>
  );
}

/** Asks for a proxy's username and password; YapYap closes the window once answered. */
export function ProxyLogin({ api }: { readonly api: ChromeApi }): JSX.Element {
  useEscapeToClose();
  const request = useLoaded(api.proxyLogin.request);
  return (
    <main class="proxy-login">
      <h1>{text.title}</h1>
      {request == null ? (
        <p role={request === null ? 'alert' : undefined}>
          {request === null ? text.unavailable : en.common.loading}
        </p>
      ) : (
        <Form api={api} request={request} />
      )}
    </main>
  );
}
