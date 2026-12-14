import { useEffect, type ReactNode } from 'react';

/** The MailerLite account the site's forms belong to. */
const ACCOUNT_ID = '2419897';

type MailerLite = ((...args: unknown[]) => void) & {
  fn?: { addOnClickForm?: (response: unknown) => void };
};

declare global {
  interface Window {
    /** MailerLite Universal, loaded site-wide from index.html. */
    ml?: MailerLite;
  }
}

/** Resolves once MailerLite Universal has started (it sets `ml.fn`), or gives up after 15 seconds. */
function mailerLiteReady(): Promise<boolean> {
  return new Promise((resolve) => {
    const started = Date.now();
    const check = () => {
      if (window.ml?.fn?.addOnClickForm) resolve(true);
      else if (Date.now() - started > 15000) resolve(false);
      else setTimeout(check, 100);
    };
    check();
  });
}

const registered = new Map<string, Promise<void>>();

/**
 * MailerLite only opens a pop-up it already knows about. It learns about on-click pop-ups by scanning the page
 * for `.ml-onclick-form` buttons once, when its script starts — before React has drawn this button. So the
 * pop-up is registered here instead, the same way MailerLite would have done it.
 */
function registerPopup(formId: string): Promise<void> {
  let ready = registered.get(formId);
  if (!ready) {
    ready = mailerLiteReady().then(
      (ok) =>
        new Promise<void>((resolve) => {
          if (!ok) return resolve();
          // MailerLite only answers with its own callbacks; the reply runs before the script's load event.
          const script = document.createElement('script');
          script.async = true;
          script.src = `https://assets.mailerlite.com/jsonp/${ACCOUNT_ID}/forms/${formId}?callback=ml.fn.addOnClickForm`;
          script.onload = () => resolve();
          script.onerror = () => resolve();
          document.head.appendChild(script);
        }),
    );
    registered.set(formId, ready);
  }
  return ready;
}

/** A button that opens a MailerLite pop-up sign-up form, such as the Petalle waitlist. */
export function MailerLiteButton({
  formId,
  children,
  className = '',
}: {
  formId: string;
  children: ReactNode;
  className?: string;
}) {
  useEffect(() => {
    registerPopup(formId);
  }, [formId]);

  const open = () => registerPopup(formId).then(() => window.ml?.('show', formId, true));

  return (
    <button type="button" className={`button ml-onclick-form ${className}`.trim()} onClick={open}>
      {children}
    </button>
  );
}
