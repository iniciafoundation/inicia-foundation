import { lazy, Suspense } from "react";
import { Redirect, Route, Router as WouterRouter, Switch } from "wouter";
import { localeBase, useLocale } from "@/lib/i18n";
import { ConsentBanner } from "./components/ConsentBanner";
import { MobileActionBar } from "./components/MobileActionBar";
import { InstallPrompt } from "./components/InstallPrompt";
import ErrorBoundary from "./components/ErrorBoundary";
import { SiteMetadata } from "./components/SiteMetadata";
import { ThemeProvider } from "./contexts/ThemeContext";
// The help assistant is loaded separately so it does not delay the page itself.
// If its file cannot be fetched (weak network, Google's crawler), the page stays up without the assistant.
const HelpAssistant = lazy(() => import("./components/HelpAssistant").then(m => ({ default: m.HelpAssistant })).catch(() => ({ default: () => null })));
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
import { OlaArrival } from "./components/Share";

function Router() { return <Switch><Route path="/" component={Home} /><Route path="/mision" component={Mission} /><Route path="/ideologia" component={Ideology} /><Route path="/fines" component={Fines} /><Route path="/cuenta" component={Cuenta} /><Route path="/alianzas" component={Alliances} /><Route path="/galeria">{() => <Redirect to="/alianzas" />}</Route><Route path="/colaborar" component={Collaboration} /><Route path="/contacto" component={Contact} /><Route path="/proyectos" component={Projects} /><Route path="/donar" component={Donate} /><Route path="/laboratorio" component={Laboratory} /><Route path="/economia-social" component={SocialEconomy} /><Route path="/ideas" component={Ideas} /><Route path="/altavoz" component={Altavoz} /><Route path="/redes" component={Redes} /><Route path="/privacidad" component={PrivacyPolicy} /><Route path="/cookies" component={CookiePolicy} /><Route path="/aviso-legal" component={LegalNotice} /><Route path="/noticias" component={News} /><Route path="/convenios" component={Agreements} /><Route path="/transparencia" component={Transparency} /><Route path="/solicitud/socio">{() => <Redirect to="/contacto?tipo=donar" />}</Route><Route path="/solicitud/voluntariado">{() => <Redirect to="/contacto?tipo=voluntariado" />}</Route><Route path="/proyectos/:slug" component={ProjectDetail} /><Route path="/areas/:slug" component={AreaPage} /><Route path="/identidad" component={LegalIdentity} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch>; }
function PublicAssistant() { return <Suspense fallback={null}><HelpAssistant /></Suspense>; }
/** /en/…, /ru/…, /uk/… are the same pages in that language: the language prefix is the router base. */
function LocaleRouter() { const [locale] = useLocale(); return <WouterRouter base={localeBase(locale)}><Router /></WouterRouter>; }

export default function App() { return <ErrorBoundary><ThemeProvider defaultTheme="light"><SiteMetadata /><Suspense fallback={<div className="min-h-screen bg-[#F7F3EA]" />}><LocaleRouter /></Suspense><ConsentBanner /><InstallPrompt /><MobileActionBar /><OlaArrival /><PublicAssistant /></ThemeProvider></ErrorBoundary>; }
