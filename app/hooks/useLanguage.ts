"use client";

import { useEffect, useSyncExternalStore } from "react";
import { translations, type Language } from "../data/translations";

export const LANGUAGE_STORAGE_KEY = "portfolio-language";
const LANGUAGE_CHANGE_EVENT = "portfolio-language-change";

function normalizeLanguage(value: string | null | undefined): Language {
  return value === "en" ? "en" : "id";
}

function subscribeToLanguage(callback: () => void) {
  const handleCustomEvent = () => callback();
  const handleStorageEvent = (event: StorageEvent) => {
    if (event.key === null || event.key === LANGUAGE_STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener(LANGUAGE_CHANGE_EVENT, handleCustomEvent);
  window.addEventListener("storage", handleStorageEvent);

  return () => {
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, handleCustomEvent);
    window.removeEventListener("storage", handleStorageEvent);
  };
}

function getLanguageSnapshot(): Language {
  if (typeof window === "undefined") return "id";

  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === "id" || stored === "en") {
      return stored;
    }
  } catch {
    // Fallback to document dataset when storage is unavailable.
  }

  const datasetLang = document.documentElement.dataset.lang;
  return normalizeLanguage(datasetLang);
}

function getServerLanguageSnapshot(): Language {
  return "id";
}

export function setPortfolioLanguage(nextLanguage: Language) {
  if (typeof window === "undefined") return;

  document.documentElement.lang = nextLanguage;
  document.documentElement.dataset.lang = nextLanguage;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
  } catch (error) {
    console.warn("Unable to save the portfolio language preference.", error);
  }

  window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
}

export function useLanguage() {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.lang = language;
  }, [language]);

  return {
    language,
    setLanguage: setPortfolioLanguage,
    t: translations[language],
  };
}
