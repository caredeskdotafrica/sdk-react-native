import { describe, expect, it } from "vitest";
import { createHelpConfig } from "./index.js";

const baseUrl = (value: string) =>
  createHelpConfig({ client: { baseUrl: value } }).client.baseUrl;

describe("createHelpConfig base URL", () => {
  it("accepts an https base URL and strips trailing slashes", () => {
    expect(baseUrl("https://api.example.com/")).toBe("https://api.example.com");
    expect(baseUrl("https://api.example.com/v1//")).toBe(
      "https://api.example.com/v1",
    );
  });

  it("allows http only for localhost", () => {
    expect(baseUrl("http://localhost:8787")).toBe("http://localhost:8787");
    expect(baseUrl("http://127.0.0.1:8787")).toBe("http://127.0.0.1:8787");
    expect(baseUrl("http://[::1]:8787")).toBe("http://[::1]:8787");
    expect(() => baseUrl("http://api.example.com")).toThrow(TypeError);
    expect(() => baseUrl("http://localhost.example.com")).toThrow(TypeError);
  });

  it("rejects relative, malformed and non-http(s) URLs", () => {
    expect(() => baseUrl("/v1")).toThrow(TypeError);
    expect(() => baseUrl("not a url")).toThrow(TypeError);
    expect(() => baseUrl("")).toThrow(TypeError);
    expect(() => baseUrl("ftp://api.example.com")).toThrow(TypeError);
  });

  it("rejects URLs that contain credentials", () => {
    expect(() => baseUrl("https://user:pass@api.example.com")).toThrow(
      TypeError,
    );
  });
});

describe("createHelpConfig locale", () => {
  const locale = (value?: string) =>
    createHelpConfig({
      client: { baseUrl: "https://api.example.com" },
      ...(value === undefined ? {} : { locale: value }),
    }).locale;

  it("defaults to en", () => {
    expect(locale()).toBe("en");
  });

  it("normalizes the case of language, script and region subtags", () => {
    expect(locale("EN")).toBe("en");
    expect(locale("pt-br")).toBe("pt-BR");
    expect(locale("ZH-hant-tw")).toBe("zh-Hant-TW");
    expect(locale("es-419")).toBe("es-419");
    expect(locale("  sw-KE  ")).toBe("sw-KE");
  });

  it("rejects malformed locales", () => {
    expect(() => locale("")).toThrow(TypeError);
    expect(() => locale("e")).toThrow(TypeError);
    expect(() => locale("en_US")).toThrow(TypeError);
    expect(() => locale("en-")).toThrow(TypeError);
    expect(() => locale("english-language-name")).toThrow(TypeError);
    expect(() => locale("en-toolongsubtag")).toThrow(TypeError);
  });
});
