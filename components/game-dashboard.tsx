"use client";

import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  Compass,
  Flame,
  Heart,
  Lightbulb,
  Menu,
  Settings,
  Sparkles,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type LanguageId = "js" | "python" | "php" | "dart" | "sql";

type Lesson = {
  id: LanguageId;
  name: string;
  short: string;
  color: string;
  progress: number;
  mission: number;
  question: string;
  code: string[];
  choices: string[];
  answer: number;
  explanation: string;
  topic: string;
};

type FrameworkLesson = Omit<Lesson, "id" | "progress"> & {
  id: string;
  language: LanguageId;
  description: string;
  category: string;
  foreground?: string;
};

const lessons: Lesson[] = [
  {
    id: "js",
    name: "JavaScript",
    short: "JS",
    color: "#c8ff22",
    progress: 38,
    mission: 4,
    question: "Que va afficher ce code ?",
    code: ["const score = 7;", "", "console.log(score);"],
    choices: ["7", "\"7\"", "undefined"],
    answer: 0,
    explanation: "score contient le nombre 7. console.log affiche donc 7, sans guillemets.",
    topic: "Variables & affichage",
  },
  {
    id: "python",
    name: "Python",
    short: "PY",
    color: "#78a9ff",
    progress: 12,
    mission: 2,
    question: "Quel sera le résultat ?",
    code: ["fruits = [\"pomme\", \"kiwi\"]", "", "print(len(fruits))"],
    choices: ["1", "2", "pomme, kiwi"],
    answer: 1,
    explanation: "len() compte les éléments de la liste. Elle contient deux fruits.",
    topic: "Listes & longueur",
  },
  {
    id: "php",
    name: "PHP",
    short: "PHP",
    color: "#a99cff",
    progress: 0,
    mission: 1,
    question: "Quelle syntaxe affiche un texte ?",
    code: ["<?php", "  // À toi de choisir", "?>"],
    choices: ["echo \"Salut\";", "print.text(\"Salut\")", "console.log(\"Salut\")"],
    answer: 0,
    explanation: "En PHP, echo envoie une ou plusieurs chaînes vers la sortie.",
    topic: "Premiers affichages",
  },
  {
    id: "dart",
    name: "Dart",
    short: "DART",
    color: "#43d7d0",
    progress: 0,
    mission: 1,
    question: "Quel mot-clé crée une valeur constante ?",
    code: ["void main() {", "  ___ langage = 'Dart';", "}"],
    choices: ["let", "const", "define"],
    answer: 1,
    explanation: "const crée une constante connue au moment de la compilation en Dart.",
    topic: "Variables & constantes",
  },
  {
    id: "sql",
    name: "SQL",
    short: "SQL",
    color: "#ffb657",
    progress: 0,
    mission: 1,
    question: "Quelle requête lit tous les utilisateurs ?",
    code: ["-- Table : utilisateurs", "-- Colonnes : id, nom, email"],
    choices: ["GET utilisateurs", "SELECT * FROM utilisateurs;", "READ ALL utilisateurs;"],
    answer: 1,
    explanation: "SELECT choisit les données, * toutes les colonnes, et FROM indique la table.",
    topic: "Premières requêtes",
  },
];

const frameworkLessons: FrameworkLesson[] = [
  {
    id: "react", language: "js", name: "React", short: "RE", color: "#61dafb", mission: 1,
    category: "Bibliothèque d’interface", description: "Construire des interfaces avec des composants réutilisables.",
    topic: "Composants & propriétés", question: "Comment transmet-on ce prénom au composant ?",
    code: ["function Bonjour({ nom }) {", "  return <h1>Salut {nom}</h1>;", "}"],
    choices: ["<Bonjour nom=\"Ada\" />", "<Bonjour:nom Ada />", "Bonjour(\"nom: Ada\")"], answer: 0,
    explanation: "En React, une propriété est passée comme un attribut JSX puis reçue dans les props du composant.",
  },
  {
    id: "vue", language: "js", name: "Vue", short: "VU", color: "#42b883", mission: 1,
    category: "Framework progressif", description: "Créer des interfaces réactives à partir de modèles simples.",
    topic: "Réactivité & templates", question: "Quelle syntaxe affiche message dans le template ?",
    code: ["<script setup>", "const message = 'Bonjour'", "</script>"],
    choices: ["{{ message }}", "${message}", "<message />"], answer: 0,
    explanation: "Vue utilise les doubles accolades pour interpoler une valeur JavaScript dans un template.",
  },
  {
    id: "angular", language: "js", name: "Angular", short: "NG", color: "#b81742", foreground: "#ffffff", mission: 1,
    category: "Framework complet", description: "Structurer de grandes applications avec composants et services.",
    topic: "Liaison de données", question: "Quelle syntaxe écoute un clic dans Angular ?",
    code: ["<button ___=\"incrementer()\">", "  Ajouter", "</button>"],
    choices: ["(click)", "@click", "on:click"], answer: 0,
    explanation: "Angular place l’événement entre parenthèses : (click) appelle ici la méthode incrementer().",
  },
  {
    id: "django", language: "python", name: "Django", short: "DJ", color: "#44b78b", mission: 1,
    category: "Framework web complet", description: "Développer un site avec routage, ORM et administration intégrés.",
    topic: "Vues & réponses", question: "Que renvoie cette vue Django ?",
    code: ["def accueil(request):", "    return HttpResponse('Bonjour')"],
    choices: ["Une réponse HTTP contenant Bonjour", "Une table SQL", "Un fichier Python"], answer: 0,
    explanation: "Une vue Django reçoit une requête et renvoie une réponse HTTP au navigateur.",
  },
  {
    id: "flask", language: "python", name: "Flask", short: "FL", color: "#8aa0b8", mission: 1,
    category: "Micro-framework web", description: "Créer rapidement de petites applications web flexibles.",
    topic: "Routes minimales", question: "À quelle URL cette fonction répond-elle ?",
    code: ["@app.get('/salut')", "def salut():", "    return 'Bonjour'"],
    choices: ["/salut", "/bonjour", "/app/salut"], answer: 0,
    explanation: "Le décorateur @app.get('/salut') associe la fonction à une requête GET sur /salut.",
  },
  {
    id: "fastapi", language: "python", name: "FastAPI", short: "FA", color: "#00a890", mission: 1,
    category: "Framework d’API", description: "Construire des API typées avec validation et documentation automatique.",
    topic: "Paramètres typés", question: "Quel type FastAPI attend-il pour id ?",
    code: ["@app.get('/users/{id}')", "def user(id: int):", "    return {'id': id}"],
    choices: ["Un entier", "Une liste", "Toujours une chaîne"], answer: 0,
    explanation: "L’annotation id: int demande un entier ; FastAPI valide et convertit la valeur reçue.",
  },
  {
    id: "laravel", language: "php", name: "Laravel", short: "LA", color: "#b92f20", foreground: "#ffffff", mission: 1,
    category: "Framework web complet", description: "Créer des applications expressives avec routes, modèles et vues.",
    topic: "Routes & contrôleurs", question: "Quelle URL déclenche cette route ?",
    code: ["Route::get('/profil', function () {", "    return view('profil');", "});"],
    choices: ["/profil", "/view/profil", "/route/profil"], answer: 0,
    explanation: "Route::get associe une requête GET sur /profil à la fonction qui renvoie la vue.",
  },
  {
    id: "symfony", language: "php", name: "Symfony", short: "SY", color: "#151515", foreground: "#ffffff", mission: 1,
    category: "Framework à composants", description: "Bâtir des applications robustes à partir de composants réutilisables.",
    topic: "Contrôleurs & attributs", question: "Quel chemin ouvre cette action ?",
    code: ["#[Route('/articles', name: 'articles')]", "public function index(): Response {", "    // ...", "}"],
    choices: ["/articles", "/index", "/articles/index.php"], answer: 0,
    explanation: "L’attribut Route déclare ici le chemin /articles pour cette action du contrôleur.",
  },
  {
    id: "codeigniter", language: "php", name: "CodeIgniter", short: "CI", color: "#a92b17", foreground: "#ffffff", mission: 1,
    category: "Framework léger", description: "Développer rapidement avec une structure MVC compacte.",
    topic: "Contrôleurs MVC", question: "Quelle méthode est appelée par défaut ?",
    code: ["class Accueil extends BaseController {", "  public function index() {", "    return view('accueil');", "  }", "}"],
    choices: ["index()", "view()", "BaseController()"], answer: 0,
    explanation: "Dans une route de contrôleur classique, index() sert couramment de méthode d’entrée par défaut.",
  },
  {
    id: "flutter", language: "dart", name: "Flutter", short: "FL", color: "#50bff5", mission: 1,
    category: "Toolkit d’interface", description: "Créer des applications mobiles, web et desktop avec des widgets.",
    topic: "Arbre de widgets", question: "Quel widget affiche un texte ?",
    code: ["return Scaffold(", "  body: ___('Bonjour'),", ");"],
    choices: ["Text", "Label", "Paragraph"], answer: 0,
    explanation: "Flutter compose l’interface avec des widgets ; Text affiche une chaîne de caractères.",
  },
  {
    id: "serverpod", language: "dart", name: "Serverpod", short: "SP", color: "#4f3dbd", foreground: "#ffffff", mission: 1,
    category: "Framework full-stack", description: "Créer un backend Dart typé pour une application Flutter.",
    topic: "Endpoints serveur", question: "Où s’exécute cette méthode ?",
    code: ["class HelloEndpoint extends Endpoint {", "  Future<String> hello(Session session) async {", "    return 'Bonjour';", "  }", "}"],
    choices: ["Sur le serveur", "Dans un widget Flutter", "Dans le navigateur uniquement"], answer: 0,
    explanation: "Un Endpoint Serverpod expose une méthode exécutée côté serveur, appelable depuis le client généré.",
  },
  {
    id: "dart-frog", language: "dart", name: "Dart Frog", short: "DF", color: "#00bfa5", mission: 1,
    category: "Framework d’API", description: "Construire des API Dart rapides avec un routage par fichiers.",
    topic: "Handlers HTTP", question: "Que produit ce handler ?",
    code: ["Response onRequest(RequestContext context) {", "  return Response(body: 'Bonjour');", "}"],
    choices: ["Une réponse HTTP", "Un widget", "Une migration SQL"], answer: 0,
    explanation: "Dart Frog appelle le handler pour la route et renvoie son objet Response au client HTTP.",
  },
  {
    id: "prisma", language: "sql", name: "Prisma", short: "PR", color: "#2d3748", foreground: "#ffffff", mission: 1,
    category: "ORM typé", description: "Interroger une base SQL avec un client généré et typé.",
    topic: "Lecture de données", question: "Que récupère cette requête Prisma ?",
    code: ["const users = await prisma.user.findMany();"],
    choices: ["Plusieurs utilisateurs", "Un seul utilisateur", "Le schéma de la base"], answer: 0,
    explanation: "findMany() lit plusieurs lignes du modèle user, comme un SELECT portant sur plusieurs résultats.",
  },
  {
    id: "drizzle", language: "sql", name: "Drizzle", short: "DR", color: "#c5f74f", mission: 1,
    category: "ORM SQL typé", description: "Écrire des requêtes proches de SQL avec une sécurité de types.",
    topic: "Sélection typée", question: "Quelle opération SQL cette expression représente-t-elle ?",
    code: ["const users = await db", "  .select()", "  .from(usersTable);"],
    choices: ["SELECT", "INSERT", "DELETE"], answer: 0,
    explanation: "select().from(...) correspond à une lecture SELECT depuis la table indiquée.",
  },
  {
    id: "sequelize", language: "sql", name: "Sequelize", short: "SQ", color: "#52a8ff", mission: 1,
    category: "ORM Node.js", description: "Manipuler des tables SQL à travers des modèles JavaScript.",
    topic: "Modèles & filtres", question: "Que fait findAll dans cet exemple ?",
    code: ["const actifs = await User.findAll({", "  where: { actif: true }", "});"],
    choices: ["Lit les utilisateurs actifs", "Supprime les utilisateurs actifs", "Crée une table"], answer: 0,
    explanation: "findAll lit les lignes du modèle User qui respectent le filtre where.",
  },
];

const routeSteps = [
  { label: "Départ", state: "done" },
  { label: "Variables", state: "done" },
  { label: "Types", state: "done" },
  { label: "Affichage", state: "active" },
  { label: "Opérateurs", state: "next" },
  { label: "Conditions", state: "locked" },
  { label: "Boucles", state: "locked" },
];

const frameworkRouteSteps = [
  { label: "Découverte", state: "active" },
  { label: "Composants", state: "locked" },
  { label: "Données", state: "locked" },
  { label: "Projet guidé", state: "locked" },
];

export function GameDashboard() {
  const [activeId, setActiveId] = useState<LanguageId>("js");
  const [learningMode, setLearningMode] = useState<"language" | "framework">("language");
  const [activeFrameworkId, setActiveFrameworkId] = useState("react");
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [xp, setXp] = useState(840);
  const [completedTracks, setCompletedTracks] = useState<Set<string>>(() => new Set());
  const [lastRewardedTrack, setLastRewardedTrack] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const lesson = useMemo(() => lessons.find((item) => item.id === activeId)!, [activeId]);
  const availableFrameworks = useMemo(() => frameworkLessons.filter((item) => item.language === activeId), [activeId]);
  const activeFramework = useMemo(
    () => frameworkLessons.find((item) => item.id === activeFrameworkId) ?? availableFrameworks[0],
    [activeFrameworkId, availableFrameworks],
  );
  const currentTrack = learningMode === "framework" ? activeFramework : lesson;
  const currentTrackKey = learningMode === "framework" ? `${activeId}:${activeFramework.id}` : `${activeId}:language`;
  const isCurrentCompleted = completedTracks.has(currentTrackKey);
  const trackProgress = learningMode === "framework" ? (isCurrentCompleted ? 25 : 0) : lesson.progress;
  const frameworkLabel = activeId === "sql" ? "Outils & ORM" : "Frameworks";
  const activeRouteSteps = learningMode === "framework"
    ? frameworkRouteSteps.map((step, index) => ({
        ...step,
        state: index === 0 && isCurrentCompleted ? "done" : index === 1 && isCurrentCompleted ? "next" : step.state,
      }))
    : routeSteps;
  const choiceOffset = useMemo(
    () => [...currentTrack.id].reduce((sum, character) => sum + character.charCodeAt(0), 0) % currentTrack.choices.length,
    [currentTrack],
  );
  const visibleChoices = useMemo(
    () => currentTrack.choices.map((_, index) => currentTrack.choices[(index + choiceOffset) % currentTrack.choices.length]),
    [choiceOffset, currentTrack],
  );
  const visibleAnswer = visibleChoices.indexOf(currentTrack.choices[currentTrack.answer]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!mobileNav || !isMobile) return;
    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileNav(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      menuButton?.focus();
    };
  }, [isMobile, mobileNav]);

  function switchLesson(id: LanguageId) {
    setActiveId(id);
    setLearningMode("language");
    setActiveFrameworkId(frameworkLessons.find((item) => item.language === id)!.id);
    setSelected(null);
    setStatus("idle");
    setShowHint(false);
    setLastRewardedTrack(null);
    setMobileNav(false);
  }

  function switchTrack(mode: "language" | "framework", frameworkId?: string) {
    setLearningMode(mode);
    if (frameworkId) setActiveFrameworkId(frameworkId);
    setSelected(null);
    setStatus("idle");
    setShowHint(false);
    setLastRewardedTrack(null);
  }

  function validate() {
    if (selected === null || status === "correct") return;
    if (selected === visibleAnswer) {
      setStatus("correct");
      if (!completedTracks.has(currentTrackKey)) {
        setCompletedTracks((current) => new Set(current).add(currentTrackKey));
        setLastRewardedTrack(currentTrackKey);
        setXp((current) => current + 20);
      } else {
        setLastRewardedTrack(null);
      }
    } else {
      setStatus("wrong");
    }
  }

  return (
    <main className="app-shell">
      <header className="mobile-header" inert={mobileNav && isMobile ? true : undefined}>
        <button ref={menuButtonRef} className="icon-button" onClick={() => setMobileNav(true)} aria-label="Ouvrir la navigation" aria-expanded={mobileNav} aria-controls="language-sidebar">
          <Menu size={21} />
        </button>
        <a className="mobile-brand" href="#top" aria-label="Codexia, accueil">
          <span className="brand-mark"><Code2 size={18} /></span>
          CODEXIA
        </a>
        <div className="mobile-xp"><Sparkles size={16} /> {xp}</div>
      </header>

      {mobileNav && <button className="nav-scrim" onClick={() => setMobileNav(false)} aria-label="Fermer la navigation" />}

      <aside id="language-sidebar" className={`sidebar ${mobileNav ? "sidebar-open" : ""}`} aria-label="Parcours de langues" aria-hidden={isMobile && !mobileNav} inert={isMobile && !mobileNav ? true : undefined}>
        <div className="brand-row">
          <a className="brand" href="#top" aria-label="Codexia, accueil">
            <span className="brand-mark"><Code2 size={22} /></span>
            <span><strong>CODEXIA</strong><small>Apprendre. Tester. Avancer.</small></span>
          </a>
          <button ref={closeButtonRef} className="sidebar-close" onClick={() => setMobileNav(false)} aria-label="Fermer la navigation">
            <X size={20} />
          </button>
        </div>

        <nav className="language-nav">
          <p className="nav-label">Mes expéditions</p>
          {lessons.map((item) => (
            <button
              key={item.id}
              className={`language-item ${activeId === item.id ? "is-active" : ""}`}
              style={{ "--language-color": item.color } as React.CSSProperties}
              onClick={() => switchLesson(item.id)}
              aria-current={activeId === item.id ? "page" : undefined}
            >
              <span className="language-monogram">{item.short}</span>
              <span className="language-copy">
                <span><strong>{item.name}</strong><em>{item.progress}%</em></span>
                <span className="mini-progress"><i style={{ width: `${item.progress}%` }} /></span>
              </span>
              <ChevronRight size={17} />
            </button>
          ))}
        </nav>

        <div className="sidebar-note">
          <Compass size={19} />
          <div><strong>Cap de la semaine</strong><span>Terminer 3 missions</span></div>
          <b>2/3</b>
        </div>

        <button className="profile-button">
          <span className="avatar">AM</span>
          <span><strong>Alex Martin</strong><small>Niveau 8 · Explorateur</small></span>
          <Settings size={18} />
        </button>
      </aside>

      <section className="workspace" id="top" inert={mobileNav && isMobile ? true : undefined}>
        <header className="topbar">
          <div className="expedition-chip"><span style={{ background: currentTrack.color }} /> Expédition : {lesson.name} / {learningMode === "framework" ? currentTrack.name : "Fondamentaux"}</div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Paramètres"><Settings size={20} /></button>
            <button className="avatar-button" aria-label="Voir le profil"><UserRound size={20} /></button>
          </div>
        </header>

        <div className="page-heading">
          <div>
            <h1>Ton expédition continue.</h1>
            <p>{learningMode === "framework" ? `Découvre comment ${currentTrack.name} transforme les bases de ${lesson.name} en applications concrètes.` : "Maîtrise d’abord le langage, puis explore les outils qui permettent de construire plus vite."}</p>
          </div>
          <div className="streak-stamp"><Flame size={20} /> <strong>7 jours</strong><span>série active</span></div>
        </div>

        <section className="track-switcher" aria-label={`Parcours ${lesson.name}`}>
          <div className="track-intro">
            <strong>Choisis ton terrain</strong>
            <span>{activeId === "sql" ? "Après SQL, pratique avec trois outils de données populaires." : `Après les bases, découvre trois frameworks populaires de ${lesson.name}.`}</span>
          </div>
          <div className="track-options">
            <button className={learningMode === "language" ? "is-active" : ""} onClick={() => switchTrack("language")}>
              <span style={{ background: lesson.color }}>{lesson.short}</span>
              <b>Fondamentaux</b>
              <small>Le langage</small>
            </button>
            {availableFrameworks.map((framework) => (
              <button
                key={framework.id}
                className={learningMode === "framework" && activeFramework.id === framework.id ? "is-active" : ""}
                onClick={() => switchTrack("framework", framework.id)}
                aria-pressed={learningMode === "framework" && activeFramework.id === framework.id}
              >
                <span style={{ background: framework.color, color: framework.foreground ?? "#101a3a" }}>{framework.short}</span>
                <b>{framework.name}</b>
                <small>{framework.category}</small>
              </button>
            ))}
          </div>
          {learningMode === "framework" && <p className="track-description"><strong>{frameworkLabel} · {currentTrack.name}</strong>{activeFramework.description}</p>}
        </section>

        <div className="content-grid">
          <article className="mission-panel" style={{ "--lesson-color": currentTrack.color, "--lesson-foreground": learningMode === "framework" ? (activeFramework.foreground ?? "#101a3a") : "#101a3a" } as React.CSSProperties}>
            <div className="mission-heading">
              <span className="mission-badge">{currentTrack.short}</span>
              <div><p>{currentTrack.name} · Mission {String(currentTrack.mission).padStart(2, "0")}</p><h2>{currentTrack.topic}</h2></div>
              <span className="mission-time">≈ 3 min</span>
            </div>

            <div className="question-block">
              <span className="question-index">QUESTION 1 / {learningMode === "framework" ? "1" : "4"}</span>
              <h3>{currentTrack.question}</h3>
              <div className="code-window" aria-label="Extrait de code">
                <div className="code-title"><span /><span /><span /><b>mission.{currentTrack.id}</b></div>
                <pre>{currentTrack.code.map((line, index) => <code key={`${line}-${index}`}><span>{index + 1}</span>{line || " "}</code>)}</pre>
              </div>
            </div>

            <div className="choices" role="radiogroup" aria-label="Choisis une réponse">
              {visibleChoices.map((choice, index) => {
                const revealCorrect = status !== "idle" && index === visibleAnswer;
                const revealWrong = status === "wrong" && selected === index;
                return (
                  <label
                    key={`${currentTrackKey}-${choice}`}
                    className={`choice ${selected === index ? "is-selected" : ""} ${revealCorrect ? "is-correct" : ""} ${revealWrong ? "is-wrong" : ""}`}
                  >
                    <input type="radio" name={`answer-${currentTrackKey}`} value={index} checked={selected === index} onChange={() => { setSelected(index); setStatus("idle"); }} />
                    <span className="choice-key">{String.fromCharCode(65 + index)}</span>
                    <code>{choice}</code>
                    {revealCorrect && <Check size={19} />}
                    {revealWrong && <X size={19} />}
                  </label>
                );
              })}
            </div>

            {(showHint || status !== "idle") && (
              <div className={`feedback ${status}`} role="status">
                <Lightbulb size={21} />
                <div>
                  <strong>{status === "correct" ? (lastRewardedTrack === currentTrackKey ? "Bien joué ! +20 XP" : "Réponse correcte — mission déjà validée") : status === "wrong" ? "Presque. Essaie encore." : "Indice de terrain"}</strong>
                  <p>{status === "idle" ? (learningMode === "framework" ? `Observe la convention propre à ${currentTrack.name} dans l’extrait.` : `Observe le type de la valeur stockée dans ${lesson.id === "js" ? "score" : "la variable"}.`) : currentTrack.explanation}</p>
                </div>
              </div>
            )}

            <div className="mission-actions">
              <button className="hint-button" onClick={() => setShowHint((value) => !value)}><BookOpen size={19} /> {showHint ? "Masquer l’indice" : "Voir un indice"}</button>
              <button className="validate-button" onClick={validate} disabled={selected === null || status === "correct"}>
                {status === "correct" ? "Mission réussie" : "Valider ma réponse"}<ArrowRight size={20} />
              </button>
            </div>
          </article>

          <aside className="field-log" aria-label="Carnet de progression">
            <div className="log-title"><span>Carnet de terrain</span><b>NIV. 08</b></div>
            <div className="xp-block">
              <Trophy size={26} />
              <div><strong>{xp} XP</strong><span>160 XP avant le niveau 9</span></div>
            </div>
            <div className="xp-bar"><i style={{ width: `${Math.min((xp % 1000) / 10, 100)}%` }} /></div>
            <div className="stat-row">
              <div><Heart size={20} fill="currentColor" /><span><strong>3 vies</strong><small>au complet</small></span></div>
              <div><Flame size={20} /><span><strong>7 jours</strong><small>record : 12</small></span></div>
            </div>

            <div className="daily-list">
              <h3>Plan du jour</h3>
              <div className="daily-item is-current"><span><Check size={15} /></span><div><strong>Révision express</strong><small>Terminé · +10 XP</small></div></div>
              <div className={`daily-item ${isCurrentCompleted ? "is-current" : ""}`}><span>{isCurrentCompleted ? <Check size={15} /> : 2}</span><div><strong>{currentTrack.topic}</strong><small>{isCurrentCompleted ? "Mission terminée" : "Mission en cours"}</small></div></div>
              <div className="daily-item is-locked"><span>3</span><div><strong>Défi minute</strong><small>Se débloque ensuite</small></div></div>
            </div>
            <button className="secondary-button">Voir toutes les missions <ArrowRight size={18} /></button>
          </aside>
        </div>

        <section className="route-section" aria-labelledby="route-title">
          <div className="route-heading"><div><h2 id="route-title">Le chemin jusqu’au sommet</h2><p>Expédition {currentTrack.name} · {learningMode === "framework" ? "1 mission disponible · suite en préparation" : "8 missions"}</p></div><span>{trackProgress}% exploré</span></div>
          <div className="route-track" style={{ gridTemplateColumns: `repeat(${activeRouteSteps.length}, 1fr)` }}>
            <div className="route-line"><i style={{ width: `${trackProgress}%` }} /></div>
            {activeRouteSteps.map((step, index) => (
              <div className={`route-step ${step.state}`} key={step.label}>
                <button aria-label={`${step.label} — ${step.state === "done" ? "terminé" : step.state === "active" ? "en cours" : "à venir"}`} disabled={step.state === "locked"}>
                  {step.state === "done" ? <Check size={17} /> : index + 1}
                </button>
                <strong>{step.label}</strong>
                <span>{step.state === "active" ? "En cours" : step.state === "done" ? "Terminé" : step.state === "next" ? "Suivant" : "Verrouillé"}</span>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
