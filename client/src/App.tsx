import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { Redirect, Route, Router as WouterRouter, Switch, useLocation, useSearch } from "wouter";
import { localeBase, stripLocale, useLocale } from "@/lib/i18n";
import { ConsentBanner } from "./components/ConsentBanner";
import { MobileActionBar } from "./components/MobileActionBar";
import { InstallPrompt } from "./components/InstallPrompt";
import ErrorBoundary from "./components/ErrorBoundary";
import { SiteMetadata } from "./components/SiteMetadata";
import { ThemeProvider } from "./contexts/ThemeContext";
// The help assistant is loaded separately so it does not delay the page itself.
const HelpAssistant = lazy(() => import("./components/HelpAssistant").then(m => ({ default: m.HelpAssistant })));
// Background ripples, donation confetti: also loaded after the page, and idle until needed.
const SiteEffects = lazy(() => import("./components/SiteEffects").then(m => ({ default: m.SiteEffects })));
const Contact = lazy(() => import("./pages/Contact"));
const Agreements = lazy(() => import("./pages/Agreements"));
const Transparency = lazy(() => import("./pages/Transparency"));
const Donate = lazy(() => import("./pages/Donate"));
const News = lazy(() => import("./pages/News"));
const Collaboration = lazy(() => import("./pages/Collaboration"));
const Alliances = lazy(() => import("./pages/Alliances"));
import Home from "./pages/Home";
const LegalIdentity = lazy(() => import("./pages/LegalIdentity"));
const Ideology = lazy(() => import("./pages/Ideology"));
const Essays = lazy(() => import("./pages/Essays"));
const Manifesto = lazy(() => import("./pages/Manifesto"));
const Fines = lazy(() => import("./pages/Fines"));
const Cuenta = lazy(() => import("./pages/Cuenta"));
const Mission = lazy(() => import("./pages/Mission"));
import NotFound from "./pages/NotFound";
const PrivacyPolicy = lazy(() => import("./pages/LegalPages").then(m => ({ default: m.PrivacyPolicy })));
const CookiePolicy = lazy(() => import("./pages/LegalPages").then(m => ({ default: m.CookiePolicy })));
const LegalNotice = lazy(() => import("./pages/LegalPages").then(m => ({ default: m.LegalNotice })));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Projects = lazy(() => import("./pages/Projects"));
const Laboratory = lazy(() => import("./pages/Laboratory"));
const SocialEconomy = lazy(() => import("./pages/SocialEconomy"));
const AreaPage = lazy(() => import("./pages/Area"));
const Ideas = lazy(() => import("./pages/Ideas"));
const Altavoz = lazy(() => import("./pages/Altavoz"));
const Redes = lazy(() => import("./pages/Redes"));
const Ucrania = lazy(() => import("./pages/Ucrania"));
const Network = lazy(() => import("./pages/Network"));
import { OlaArrival } from "./components/Share";
import { ScrollToTop } from "./components/ScrollToTop";
import { BackToTop } from "./components/BackToTop";

function Router() { return <Switch><Route path="/" component={Home} /><Route path="/mision" component={Mission} /><Route path="/ideologia" component={Ideology} /><Route path="/humanity-forward" component={Manifesto} /><Route path="/ideologia/ensayos" component={Essays} /><Route path="/ideologia/ensayos/:slug" component={Essays} /><Route path="/fines" component={Fines} /><Route path="/cuenta" component={Cuenta} /><Route path="/alianzas" component={Alliances} /><Route path="/galeria">{() => <Redirect to="/alianzas" />}</Route><Route path="/colaborar" component={Collaboration} /><Route path="/contacto" component={Contact} /><Route path="/proyectos" component={Projects} /><Route path="/donar" component={Donate} /><Route path="/laboratorio" component={Laboratory} /><Route path="/formacion-digital-cyl">{() => <Redirect to="/proyectos/competencias-digitales-castilla-y-leon" />}</Route><Route path="/economia-social" component={SocialEconomy} /><Route path="/ideas" component={Ideas} /><Route path="/altavoz" component={Altavoz} /><Route path="/redes" component={Redes} /><Route path="/ucrania" component={Ucrania} /><Route path="/red" component={Network} /><Route path="/privacidad" component={PrivacyPolicy} /><Route path="/cookies" component={CookiePolicy} /><Route path="/aviso-legal" component={LegalNotice} /><Route path="/noticias" component={News} /><Route path="/convenios" component={Agreements} /><Route path="/transparencia" component={Transparency} /><Route path="/solicitud/socio">{() => <Redirect to="/contacto?tipo=donar" />}</Route><Route path="/solicitud/voluntariado">{() => <Redirect to="/contacto?tipo=voluntariado" />}</Route><Route path="/proyectos/:slug" component={ProjectDetail} /><Route path="/areas/:slug" component={AreaPage} /><Route path="/identidad" component={LegalIdentity} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch>; }
function PublicAssistant() { return <Suspense fallback={null}><HelpAssistant /><SiteEffects /></Suspense>; }
/** /en/…, /ru/…, /uk/… are the same pages in that language: the language prefix is the router base.
 * Everything that renders links (pages, bottom action bar, cookie banner, help assistant) sits inside it,
 * so a link written as "/contacto" becomes "/ru/contacto" for a Russian visitor. */
function LocaleScope({ children }: { children: ReactNode }) { const [locale] = useLocale(); return <WouterRouter base={localeBase(locale)}><LocaleGuard /><ScrollToTop />{children}</WouterRouter>; }
/** Safety net: an address without the active language prefix (wouter reports it as "~/…") is moved into it,
 * instead of leaving the router with no page to show (the black screen). */
function LocaleGuard() {
  const [location, navigate] = useLocation();
  const search = useSearch();
  useEffect(() => {
    if (!location.startsWith("~")) return;
    const path = stripLocale(location.slice(1)) || "/";
    navigate(path + (search ? `?${search}` : "") + window.location.hash, { replace: true });
  }, [location, search, navigate]);
  return null;
}

export default function App() { return <ErrorBoundary><ThemeProvider defaultTheme="light"><SiteMetadata /><LocaleScope><Suspense fallback={<div className="min-h-screen bg-[#F7F3EA]" />}><Router /></Suspense><ConsentBanner /><InstallPrompt /><MobileActionBar /><OlaArrival /><BackToTop /><PublicAssistant /></LocaleScope></ThemeProvider></ErrorBoundary>; }
