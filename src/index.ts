export interface HelpClientOptions {
  /** Absolute https URL of the Caredesk API. http is allowed only for localhost. */
  baseUrl: string;
}

export interface HelpConfigOptions {
  client: HelpClientOptions;
  /** BCP 47 language tag, for example `en` or `pt-BR`. Defaults to `en`. */
  locale?: string;
}

export interface HelpConfig {
  readonly client: {
    /** The validated base URL, without a trailing slash. */
    readonly baseUrl: string;
  };
  /** The normalized locale tag. */
  readonly locale: string;
}

export const DEFAULT_LOCALE = "en";

const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);

// Language (2-3 letters) followed by subtags of 1-8 letters or digits.
const LOCALE_PATTERN = /^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{1,8})*$/;

function normalizeBaseUrl(baseUrl: unknown): string {
  if (typeof baseUrl !== "string") {
    throw new TypeError("baseUrl must be a string");
  }

  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    throw new TypeError("baseUrl must be an absolute URL");
  }

  if (url.protocol === "http:") {
    if (!LOCAL_HOSTNAMES.has(url.hostname)) {
      throw new TypeError(
        "baseUrl must use https (http is allowed only for localhost)",
      );
    }
  } else if (url.protocol !== "https:") {
    throw new TypeError(
      "baseUrl must use https (http is allowed only for localhost)",
    );
  }

  if (url.username !== "" || url.password !== "") {
    throw new TypeError("baseUrl must not contain credentials");
  }

  return url.href.replace(/\/+$/, "");
}

function normalizeLocale(locale: unknown): string {
  if (locale === undefined) {
    return DEFAULT_LOCALE;
  }

  if (typeof locale !== "string") {
    throw new TypeError("locale must be a string");
  }

  const tag = locale.trim();
  if (!LOCALE_PATTERN.test(tag)) {
    throw new TypeError(
      'locale must be a BCP 47 language tag such as "en" or "pt-BR"',
    );
  }

  return tag
    .split("-")
    .map((subtag, index) => {
      if (index === 0) return subtag.toLowerCase();
      if (/^[A-Za-z]{4}$/.test(subtag)) {
        return subtag.charAt(0).toUpperCase() + subtag.slice(1).toLowerCase();
      }
      if (/^[A-Za-z]{2}$/.test(subtag)) return subtag.toUpperCase();
      return subtag.toLowerCase();
    })
    .join("-");
}

/**
 * Validates and normalizes the configuration for Caredesk in-app help.
 *
 * Pre-release: this only validates its input. The in-app help components
 * arrive in a later release.
 */
export function createHelpConfig(options: HelpConfigOptions): HelpConfig {
  return {
    client: { baseUrl: normalizeBaseUrl(options.client.baseUrl) },
    locale: normalizeLocale(options.locale),
  };
}
