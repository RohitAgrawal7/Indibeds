"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { cartLineId, describeAdd, mergeCartLine } from "@/lib/journey";
import { useCatalog } from "@/components/catalog-provider";
import { getProduct } from "@/lib/catalog";
import type {
  AddIntent,
  CartLine,
  Draft,
  FabricFilter,
  FabricId,
  SizeId,
  ToastMessage,
} from "@/lib/types";
import { emptyDraft, syncDraftName } from "@/lib/types";

const CART_KEY = "indibeds-bag";
const DRAFT_KEY = "indibeds-draft";
const THEME_KEY = "indibeds-theme";

const emptyLines: CartLine[] = [];
let linesCache: CartLine[] = emptyLines;
let linesReady = false;
const lineListeners = new Set<() => void>();

function emitLines() {
  lineListeners.forEach((listener) => listener());
}

function readLines() {
  if (linesReady) return linesCache;
  if (typeof window === "undefined") return emptyLines;
  linesReady = true;
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
    linesCache = Array.isArray(parsed)
      ? parsed.filter(
          (line): line is CartLine =>
            !!line &&
            typeof line.id === "string" &&
            typeof line.productId === "string" &&
            typeof line.qty === "number" &&
            line.qty > 0,
        )
      : [];
  } catch {
    linesCache = [];
  }
  return linesCache;
}

function writeLines(next: CartLine[]) {
  linesCache = next;
  linesReady = true;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(next));
  } catch {
    /* Bag still works for this visit if storage is blocked. */
  }
  emitLines();
}

function subscribeLines(listener: () => void) {
  lineListeners.add(listener);
  return () => {
    lineListeners.delete(listener);
  };
}

let draftCache: Draft = emptyDraft;
let draftReady = false;
const draftListeners = new Set<() => void>();

function emitDraft() {
  draftListeners.forEach((listener) => listener());
}

function normalizeStoredDraft(raw: Partial<Draft> & { name?: string }): Draft {
  const merged: Draft = { ...emptyDraft, ...raw };
  if (!merged.firstName && !merged.lastName && merged.name) {
    const parts = merged.name.trim().split(/\s+/);
    merged.firstName = parts[0] ?? "";
    merged.lastName = parts.slice(1).join(" ");
  }
  return syncDraftName(merged);
}

function readDraft() {
  if (draftReady) return draftCache;
  if (typeof window === "undefined") return emptyDraft;
  draftReady = true;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    draftCache = raw
      ? normalizeStoredDraft(JSON.parse(raw) as Partial<Draft>)
      : emptyDraft;
  } catch {
    draftCache = emptyDraft;
  }
  return draftCache;
}

function writeDraft(next: Draft) {
  draftCache = syncDraftName(next);
  draftReady = true;
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draftCache));
  } catch {
    /* Ignore storage failures. */
  }
  emitDraft();
}

function subscribeDraft(listener: () => void) {
  draftListeners.add(listener);
  return () => {
    draftListeners.delete(listener);
  };
}

type StoreValue = {
  cloth: FabricId;
  setCloth: (fabric: FabricId) => void;
  gridFabric: FabricFilter;
  setGridFabric: (fabric: FabricFilter) => void;
  lines: CartLine[];
  count: number;
  add: (productId: string, size: SizeId, colorId: string, qty: number) => void;
  addWithIntent: (
    productId: string,
    size: SizeId,
    colorId: string,
    qty: number,
    intent: AddIntent,
  ) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  productId: string | null;
  setProductId: (id: string | null) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  draft: Draft;
  patchDraft: (patch: Partial<Draft>) => void;
  toast: ToastMessage | null;
  dismissToast: () => void;
  pushToast: (toast: Omit<ToastMessage, "id"> & { id?: string }) => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const catalog = useCatalog();
  const pathname = usePathname();
  const router = useRouter();
  const [cloth, setCloth] = useState<FabricId>("cotton");
  const [gridFabric, setGridFabric] = useState<FabricFilter>("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [productId, setProductId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const lines = useSyncExternalStore(subscribeLines, readLines, () => emptyLines);
  const draft = useSyncExternalStore(subscribeDraft, readDraft, () => emptyDraft);
  const [pathSeen, setPathSeen] = useState(pathname);

  if (pathname !== pathSeen) {
    setPathSeen(pathname);
    setMenuOpen(false);
    setProductId(null);
    setCartOpen(false);
  }

  useEffect(() => {
    const locked = cartOpen || menuOpen || productId !== null;
    document.body.classList.toggle("lock", locked);
    return () => document.body.classList.remove("lock");
  }, [cartOpen, menuOpen, productId]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines]);

  const dismissToast = useCallback(() => setToast(null), []);

  const pushToast = useCallback((next: Omit<ToastMessage, "id"> & { id?: string }) => {
    setToast({
      id: next.id ?? `toast-${Date.now()}`,
      title: next.title,
      detail: next.detail,
      tone: next.tone,
    });
  }, []);

  const add = useCallback((productIdValue: string, size: SizeId, colorId: string, qty: number) => {
    writeLines(mergeCartLine(readLines(), { productId: productIdValue, size, colorId, qty }));
  }, []);

  const addWithIntent = useCallback(
    (productIdValue: string, size: SizeId, colorId: string, qty: number, intent: AddIntent) => {
      const product = getProduct(productIdValue, catalog);
      const safeColorId = colorId || product?.colors[0]?.id || "ivory";
      const safeSize = size || product?.sizes?.[0] || "single";
      writeLines(
        mergeCartLine(readLines(), {
          productId: productIdValue,
          size: safeSize,
          colorId: safeColorId,
          qty,
        }),
      );
      setProductId(null);
      setMenuOpen(false);

      if (product) {
        const color =
          product.colors.find((item) => item.id === safeColorId) ?? product.colors[0];
        pushToast(describeAdd(product, safeSize, color?.name ?? "Colour", qty));
      } else {
        pushToast({
          tone: "success",
          title: "Added to bag",
          detail: `Quantity ${qty}`,
        });
      }

      if (intent === "checkout") {
        setCartOpen(false);
        router.push("/checkout");
        return;
      }

      // Open bag drawer after the current paint so pathname sync does not clear it.
      window.setTimeout(() => setCartOpen(true), 0);
    },
    [catalog, pushToast, router],
  );

  const setQty = useCallback((id: string, qty: number) => {
    const next =
      qty <= 0
        ? readLines().filter((line) => line.id !== id)
        : readLines().map((line) => (line.id === id ? { ...line, qty: Math.min(8, qty) } : line));
    writeLines(next);
  }, []);

  const remove = useCallback((id: string) => {
    writeLines(readLines().filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => writeLines([]), []);

  const patchDraft = useCallback((patch: Partial<Draft>) => {
    writeDraft(syncDraftName({ ...readDraft(), ...patch }));
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      cloth,
      setCloth,
      gridFabric,
      setGridFabric,
      lines,
      count,
      add,
      addWithIntent,
      setQty,
      remove,
      clear,
      cartOpen,
      setCartOpen,
      productId,
      setProductId,
      menuOpen,
      setMenuOpen,
      draft,
      patchDraft,
      toast,
      dismissToast,
      pushToast,
    }),
    [
      add,
      addWithIntent,
      cartOpen,
      clear,
      cloth,
      count,
      dismissToast,
      draft,
      gridFabric,
      lines,
      menuOpen,
      patchDraft,
      productId,
      pushToast,
      remove,
      setQty,
      toast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}

export function toggleTheme() {
  const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    /* Theme still changes for this visit. */
  }
}

export function ThemeBoot() {
  useLayoutEffect(() => {
    bootTheme();
  }, []);
  return null;
}

export function bootTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    const theme = saved === "dark" || saved === "light" ? saved : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch {
    document.documentElement.dataset.theme = "light";
    document.documentElement.style.colorScheme = "light";
  }
}

/** Useful when debugging cart line identity. */
export function lineKey(productId: string, size: SizeId, colorId: string) {
  return cartLineId(productId, size, colorId);
}
