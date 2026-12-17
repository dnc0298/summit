"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import AITextLoading from "@/components/ui/ai-text-loading";
const LABELS = {
    proiecte: "PROIECTE",
    despre: "DESPRE MINE",
    contact: "CONTACT",
    servicii: "SERVICII",
    "graphic-design": "GRAPHIC DESIGN",
};
const ROUTE_LABELS = {
    "/contact": "CONTACT",
    "/proiecte": "TOATE PROIECTELE",
};
const PROJECT_LABELS = {
    "mierea-casei": "MIEREA CASEI",
    "build-strong": "BUILD STRONG",
    "extra-mile-zone": "EXTRA MILE ZONE",
    "bloom": "BLOOM",
    "casa-vibe": "CASA VIBE",
};
const TRANSITION_MS = 850;
const CLOSED_MASK = "inset(100% 0 0 0)";
const OPEN_MASK = "inset(0 0 0 0)";
function destinationTop(target) {
    const revealVh = Number(target.dataset.transitionRevealVh || 0);
    return target.getBoundingClientRect().top + window.scrollY + (window.innerHeight * revealVh) / 100;
}
function jumpToHash() {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) {
        window.scrollTo(0, 0);
        return;
    }
    window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target)
            window.scrollTo(0, destinationTop(target));
    });
}
function currentLocationKey() {
    return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}
export default function PageTransition() {
    const [transition, setTransition] = useState({ phase: "idle", label: "" });
    const router = useRouter();
    const pathname = usePathname();
    const routerRef = useRef(router);
    const pathnameRef = useRef(pathname);
    const activeRef = useRef(false);
    const cancelRef = useRef(false);
    const rafRef = useRef(0);
    const timerRef = useRef(0);
    const routeTimerRef = useRef(0);
    const pendingRouteRef = useRef(null);
    const unlockRef = useRef(null);
    const historyLocationRef = useRef("");
    useLayoutEffect(() => {
        routerRef.current = router;
        pathnameRef.current = pathname;
    }, [router, pathname]);
    useLayoutEffect(() => {
        const navigation = window.performance.getEntriesByType("navigation")[0];
        if (window.location.pathname !== "/" || navigation?.type !== "reload")
            return;
        if (window.location.hash) {
            const url = new URL(window.location.href);
            url.hash = "";
            window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}`);
        }
        window.scrollTo(0, 0);
    }, []);
    useEffect(() => {
        historyLocationRef.current = currentLocationKey();
        if (pendingRouteRef.current?.path !== pathname)
            return;
        if (routeTimerRef.current)
            window.clearTimeout(routeTimerRef.current);
        routeTimerRef.current = 0;
        const resolve = pendingRouteRef.current.resolve;
        pendingRouteRef.current = null;
        resolve(true);
    }, [pathname]);
    useEffect(() => {
        let disposed = false;
        const wait = (milliseconds) => new Promise((resolve) => {
            timerRef.current = window.setTimeout(() => {
                timerRef.current = 0;
                resolve();
            }, milliseconds);
        });
        const waitFrame = () => new Promise((resolve) => {
            rafRef.current = window.requestAnimationFrame(() => {
                rafRef.current = 0;
                resolve();
            });
        });
        const unlockScrollInput = () => {
            unlockRef.current?.();
            unlockRef.current = null;
        };
        const waitForRoute = (routePath) => new Promise((resolve) => {
            pendingRouteRef.current = { path: routePath, resolve };
            routerRef.current.push(routePath, { scroll: false });
            routeTimerRef.current = window.setTimeout(() => {
                routeTimerRef.current = 0;
                if (pendingRouteRef.current?.path === routePath)
                    pendingRouteRef.current = null;
                resolve(false);
            }, 8000);
        });
        const waitForCurrentPath = (routePath) => new Promise((resolve) => {
            if (pathnameRef.current === routePath) {
                resolve(true);
                return;
            }
            pendingRouteRef.current = { path: routePath, resolve };
            routeTimerRef.current = window.setTimeout(() => {
                routeTimerRef.current = 0;
                if (pendingRouteRef.current?.path === routePath)
                    pendingRouteRef.current = null;
                resolve(false);
            }, 8000);
        });
        const startTransition = async (event) => {
            const detail = event.detail;
            const id = detail?.id;
            const href = detail?.href;
            const destinationUrl = href ? new URL(href, window.location.href) : null;
            const routePath = destinationUrl?.pathname ?? null;
            const projectId = routePath === "/proiecte" ? destinationUrl?.hash.slice(1) : "";
            const force = detail?.force === true;
            const routeLabel = projectId
                ? PROJECT_LABELS[decodeURIComponent(projectId)]
                : routePath
                    ? ROUTE_LABELS[routePath]
                    : undefined;
            const label = id ? LABELS[id] : routeLabel;
            const target = id ? document.getElementById(id) : null;
            if ((!target && !routePath) || !label || activeRef.current)
                return;
            if (routePath && pathnameRef.current === routePath) {
                const sameHash = window.location.hash === (destinationUrl?.hash ?? "");
                const alreadyAtAllProjects = routePath === "/proiecte" && !destinationUrl?.hash && window.scrollY < 70;
                if (routePath !== "/proiecte" || (destinationUrl?.hash ? sameHash : alreadyAtAllProjects))
                    return;
            }
            const destination = target ? destinationTop(target) : null;
            if (!routePath && !force && destination !== null && Math.abs(destination - window.scrollY) < 70) {
                if (window.location.hash !== `#${id}`)
                    window.history.pushState({ section: id }, "", `#${id}`);
                return;
            }
            activeRef.current = true;
            cancelRef.current = false;
            // Replace the source entry so Back returns to the gallery position,
            // even when the visitor scrolled here from another section's anchor.
            const returnTarget = detail?.returnSection && pathnameRef.current === "/"
                ? document.getElementById(detail.returnSection)
                : null;
            if (routePath && returnTarget) {
                const returnUrl = new URL(window.location.href);
                returnUrl.hash = detail.returnSection;
                window.history.replaceState({
                    ...window.history.state,
                    summitReturnPosition: {
                        id: detail.returnSection,
                        offset: window.scrollY - destinationTop(returnTarget),
                    },
                }, "", `${returnUrl.pathname}${returnUrl.search}${returnUrl.hash}`);
                historyLocationRef.current = currentLocationKey();
            }
            const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const duration = reducedMotion ? 30 : TRANSITION_MS;
            const blockScroll = (inputEvent) => inputEvent.preventDefault();
            const blockScrollKeys = (inputEvent) => {
                if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(inputEvent.key))
                    inputEvent.preventDefault();
            };
            window.addEventListener("wheel", blockScroll, { passive: false, capture: true });
            window.addEventListener("touchmove", blockScroll, { passive: false, capture: true });
            window.addEventListener("keydown", blockScrollKeys, true);
            unlockRef.current = () => {
                window.removeEventListener("wheel", blockScroll, true);
                window.removeEventListener("touchmove", blockScroll, true);
                window.removeEventListener("keydown", blockScrollKeys, true);
            };
            setTransition({ phase: "closed", label });
            await waitFrame();
            if (disposed || cancelRef.current)
                return;
            setTransition({ phase: "covering", label });
            await wait(duration + 35);
            if (disposed || cancelRef.current)
                return;
            setTransition({ phase: "covered", label });
            if (routePath && href) {
                const routeChanged = pathnameRef.current !== routePath;
                if (routeChanged) {
                    const loaded = await waitForRoute(routePath);
                    if (disposed || cancelRef.current)
                        return;
                    if (!loaded)
                        setTransition({ phase: "covered", label });
                }
                await waitFrame();
                await waitFrame();
                if (disposed || cancelRef.current)
                    return;
                const destination = new URL(href, window.location.href);
                const nextUrl = `${destination.pathname}${destination.search}${destination.hash}`;
                if (routeChanged) {
                    window.history.replaceState(window.history.state, "", nextUrl);
                }
                else {
                    window.history.pushState(window.history.state, "", nextUrl);
                }
                historyLocationRef.current = currentLocationKey();
                if (destination.hash) {
                    const destinationId = decodeURIComponent(destination.hash.slice(1));
                    const projectTarget = document.getElementById(destinationId);
                    if (projectTarget)
                        window.scrollTo(0, destinationTop(projectTarget));
                }
                else {
                    window.scrollTo(0, 0);
                }
            }
            else if (target) {
                if (window.location.hash !== `#${id}`)
                    window.history.pushState({ section: id }, "", `#${id}`);
                historyLocationRef.current = currentLocationKey();
                window.scrollTo(0, destinationTop(target));
            }
            await wait(90);
            if (disposed || cancelRef.current)
                return;
            setTransition({ phase: "revealing", label });
            await wait(duration + 35);
            if (disposed || cancelRef.current)
                return;
            unlockScrollInput();
            activeRef.current = false;
            setTransition({ phase: "idle", label: "" });
        };
        const startHistoryTransition = async () => {
            if (activeRef.current)
                return;
            const routePath = window.location.pathname;
            const hash = window.location.hash;
            const id = hash ? decodeURIComponent(hash.slice(1)) : "";
            const returnPosition = window.history.state?.summitReturnPosition;
            const label = id
                ? LABELS[id] ?? PROJECT_LABELS[id] ?? ROUTE_LABELS[routePath] ?? "PROIECTE"
                : ROUTE_LABELS[routePath] ?? (routePath === "/" ? "SUMMIT." : "CONTACT");
            const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const duration = reducedMotion ? 30 : TRANSITION_MS;
            const blockScroll = (inputEvent) => inputEvent.preventDefault();
            const blockScrollKeys = (inputEvent) => {
                if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(inputEvent.key))
                    inputEvent.preventDefault();
            };
            activeRef.current = true;
            cancelRef.current = false;
            window.addEventListener("wheel", blockScroll, { passive: false, capture: true });
            window.addEventListener("touchmove", blockScroll, { passive: false, capture: true });
            window.addEventListener("keydown", blockScrollKeys, true);
            unlockRef.current = () => {
                window.removeEventListener("wheel", blockScroll, true);
                window.removeEventListener("touchmove", blockScroll, true);
                window.removeEventListener("keydown", blockScrollKeys, true);
            };
            flushSync(() => setTransition({ phase: "history-covering", label }));
            await waitFrame();
            if (disposed || cancelRef.current)
                return;
            setTransition({ phase: "covered", label });
            await wait(150);
            if (disposed || cancelRef.current)
                return;
            if (pathnameRef.current !== routePath)
                await waitForCurrentPath(routePath);
            await waitFrame();
            await waitFrame();
            if (disposed || cancelRef.current)
                return;
            if (hash) {
                const target = document.getElementById(id);
                if (target) {
                    const offset = routePath === "/" && returnPosition?.id === id && Number.isFinite(returnPosition.offset)
                        ? returnPosition.offset
                        : 0;
                    window.scrollTo(0, destinationTop(target) + offset);
                }
            }
            await wait(90);
            if (disposed || cancelRef.current)
                return;
            setTransition({ phase: "revealing", label });
            await wait(duration + 35);
            if (disposed || cancelRef.current)
                return;
            unlockScrollInput();
            activeRef.current = false;
            setTransition({ phase: "idle", label: "" });
        };
        const handleHistoryChange = () => {
            const nextLocation = currentLocationKey();
            if (nextLocation === historyLocationRef.current)
                return;
            historyLocationRef.current = nextLocation;
            void startHistoryTransition();
        };
        window.addEventListener("dc:page-transition", startTransition);
        window.addEventListener("popstate", handleHistoryChange);
        window.addEventListener("hashchange", handleHistoryChange);
        if (window.location.hash)
            window.requestAnimationFrame(jumpToHash);
        return () => {
            disposed = true;
            window.removeEventListener("dc:page-transition", startTransition);
            window.removeEventListener("popstate", handleHistoryChange);
            window.removeEventListener("hashchange", handleHistoryChange);
            if (rafRef.current)
                window.cancelAnimationFrame(rafRef.current);
            if (timerRef.current)
                window.clearTimeout(timerRef.current);
            if (routeTimerRef.current)
                window.clearTimeout(routeTimerRef.current);
            pendingRouteRef.current?.resolve(false);
            unlockScrollInput();
        };
    }, []);
    if (transition.phase === "idle")
        return null;
    const isClosing = transition.phase === "revealing";
    const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCovered = transition.phase === "covering" || transition.phase === "covered" || transition.phase === "history-covering";
    return (<>
      <div aria-hidden="true" className="pointer-events-auto fixed inset-0 z-[109]"/>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] grid place-items-center overflow-hidden bg-black" style={{
            clipPath: isClosing ? CLOSED_MASK : isCovered ? OPEN_MASK : CLOSED_MASK,
            opacity: 1,
            transition: `clip-path ${reducedMotion ? 30 : TRANSITION_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
        }}>
      <AITextLoading texts={[transition.label]} interval={1500} className="font-futura font-bold text-[clamp(1rem,3vw,2rem)] tracking-[0.3em]"/>
    </div>
    </>);
}
