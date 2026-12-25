const en = {
  title: "Privacy · tensai",
  description:
    "What tensai keeps on your phone, what can leave it and to whom, which Android permissions it asks for, and what this website does.",
  heading: "Privacy",
  updated: "Last updated",
  summaryLabel: "Summary",
  summary: [
    "The app runs on your phone.",
    "It has no account and no telemetry.",
    "Internet tools only run if you turn them on.",
  ],
  stays: {
    heading: "What stays on the phone",
    paragraphs: [
      "Models, chats, the facts tensai remembers, saved sessions and settings are stored on your phone. tensai has no account, no server of its own and no sync.",
      "Models run on the phone's own CPU or GPU. What you type is processed on the device and is not sent anywhere to generate a reply.",
    ],
  },
  personal: {
    heading: "Notifications and messages",
    paragraphs: [
      "The Notifications and messages tools are off by default (Settings, Tools). Turned on, they let the model read your recent notifications and your SMS, and reply to a notification. Notifications need Android's Notification access, SMS need the SMS permission.",
      "SMS are read when the model calls the tool: received and sent messages, up to 90 days back (7 by default), with the contact's name when tensai may read your contacts. tensai keeps no list of your SMS of its own.",
      "Notifications work differently. While the tools are on and access is allowed, tensai saves notifications as they arrive, before you ask anything about them, in a list on the phone: the app, the title and the text. An entry is kept 24 hours. When it reads, the model also gets what is showing in the notification shade, including what arrived before you allowed access. Ongoing, media and progress notifications are left out, and so are the apps you list under Excluded apps. The list is never backed up. Turning the tools off, withdrawing access or tapping Clear stored notifications erases it.",
      "What the tools return is handed to the model on the phone and saved in the chat, like any tool result. It can leave the phone only through an Internet tool, a phone action, a reply you approve, or Android's backup and transfer, described on this page.",
      "A reply to a notification goes out through the messaging app. Every time, tensai first shows the app, the conversation and the exact text, and sends only if you allow it.",
      "With the Internet tools on as well: once a chat has read notifications, SMS, contacts, calendar events, the clipboard or past chats, or drafted a message to a contact by name, every Internet call and phone action in that chat asks first and shows what it was given. If you allow it, what the model wrote there (a search query, an address, a place) can contain what it read. Facts saved in memory and your location do not set this off.",
    ],
  },
  backup: {
    heading: "Android backup",
    paragraphs: [
      "Android can back up app data to the phone's Google account. By default tensai only gives it its settings, which include the names of the apps excluded from notifications. Chats, memory facts, tool results and global instructions are added only if you turn on Back up chats with Android, in Settings, Storage. Turning it off does not delete at once a copy already stored. Android keeps at most 25 MB per app: past that, the backup stops being updated.",
      "A transfer to a new phone takes them whatever the switch says, and so can a third-party backup tool that presents itself as a transfer. Models, saved sessions, the Hugging Face token and the search API keys are never copied.",
      "Before version 0.3.7 there was no switch, and Android could include the chats in its backup.",
    ],
  },
  leaves: {
    heading: "What can leave it, and to whom",
    intro:
      "Some features need the network. They run only when you turn them on or ask for them. Each one sends what it needs to the service named below, and that service sees your IP address, as with any web request. Their own privacy policies apply.",
    items: [
      {
        term: "Hugging Face",
        text: "Model downloads. It receives requests for the model files you browse and download, and your access token if you added one for gated models.",
      },
      {
        term: "Web search",
        text: "Internet tools only, off by default. DuckDuckGo by default, with Wikipedia and Marginalia as fallbacks, or Tavily or Brave with your own key (the key goes to that provider). The provider receives the search query. The model writes the query from the whole conversation, which can include results of other tools (notifications, SMS, calendar, contacts, clipboard), so it can contain anything that is in the chat. After a chat has read personal data, each search asks first.",
      },
      {
        term: "Pages you ask it to read",
        text: "Internet tools only. The web_fetch tool opens a page over HTTPS only. An address you wrote or a search returned is read at once, any other asks first, and after a chat has read personal data every one asks. The model can write an address from anything in the conversation. The site of that page receives a normal request.",
      },
      {
        term: "Open-Meteo",
        text: "Weather questions, internet tools only. It receives the place you ask about, or the approximate location for \"here\".",
      },
      {
        term: "Wikipedia",
        text: "Lookups, internet tools only. It receives the article title or search term the model looks up.",
      },
      {
        term: "GitHub (updates)",
        text: "Only if you say yes when tensai asks whether to look for new versions (Settings, About, Check for updates changes the answer). At most once a day, when the app starts, it asks api.github.com for the latest tensai release. If you tap Update, it downloads the APK and its SHA-256 file from GitHub. No personal data and no chat is sent; GitHub sees your IP address, as with any web request.",
      },
    ],
    outro: "tensai has no account and sends no telemetry or analytics.",
  },
  permissions: {
    heading: "Android permissions and why",
    intro:
      "Internet and Alarms are granted by Android at install, without a prompt. Notification access and Install unknown apps are switches you turn on yourself in Android settings. The others are asked the first time a feature needs them. All but Internet and Alarms can be refused or revoked; the related tool or feature then stops working.",
    items: [
      {
        term: "Notifications",
        text: "Model load progress, and the notification shown while tensai keeps the loaded model running in the background (foreground service).",
      },
      {
        term: "Calendar (read)",
        text: "The read_calendar tool, when you ask about your schedule. Adding an event goes through your calendar app.",
      },
      {
        term: "Contacts (read)",
        text: "The find_contact tool, to pick the right person when you ask for a message draft, and to name the contacts in your SMS.",
      },
      {
        term: "SMS (read)",
        text: "The read_sms tool, only with the Notifications and messages tools on.",
      },
      {
        term: "Notification access",
        text: "The read_notifications and reply_notification tools. Android then shows tensai every app's notifications; those of the apps you exclude are neither kept nor read.",
      },
      {
        term: "Location (approximate)",
        text: "Weather and \"here\" questions.",
      },
      {
        term: "Internet",
        text: "Model downloads and, if you turn them on, internet tools.",
      },
      {
        term: "Alarms",
        text: "Setting alarms and timers through your clock app.",
      },
      {
        term: "Install unknown apps",
        text: "Only to install an update you asked for. Android asks you to confirm the installation.",
      },
      {
        term: "Installed apps",
        text: "No permission involved. To offer phone actions, tensai can see which installed apps can handle them (timer, alarm, calendar, messages, e-mail, browser, media) and which apps can be opened. This stays on the phone, nothing is sent anywhere.",
      },
    ],
    outro:
      "For an SMS or an e-mail, tensai opens your app with a draft, and you send it. The one thing it sends is a reply to a notification, after you have seen the exact text and allowed it.",
  },
  website: {
    heading: "This website",
    paragraphs: [
      "tensai.page sets no cookies. It counts visits with Umami, a self-hosted analytics tool: no cookies, no cross-site tracking, only aggregate data (pages viewed, referrer, country, browser, clicks on download links, copy buttons and links to other sites, page load times and script errors), never personal data. If your browser sends Do Not Track, nothing is counted. Your theme choice is kept in your browser's local storage and never leaves it.",
      "The site is hosted by Cloudflare, which processes visitors' IP addresses to deliver the pages and protect the site from abuse.",
    ],
  },
  contact: {
    heading: "Contact",
    text: "Questions about privacy:",
  },
};

const fr: typeof en = {
  title: "Confidentialité · tensai",
  description:
    "Ce que tensai garde sur le téléphone, ce qui peut en sortir et vers qui, les permissions Android demandées, et ce que fait ce site.",
  heading: "Confidentialité",
  updated: "Dernière mise à jour",
  summaryLabel: "Résumé",
  summary: [
    "L'application tourne sur le téléphone.",
    "Elle n'a ni compte ni télémétrie.",
    "Les outils Internet ne tournent que s'ils sont activés.",
  ],
  stays: {
    heading: "Ce qui reste sur le téléphone",
    paragraphs: [
      "Les modèles, les conversations, les faits mémorisés par tensai, les sessions sauvegardées et les réglages sont stockés sur le téléphone. tensai n'a ni compte, ni serveur propre, ni synchronisation.",
      "Les modèles tournent sur le CPU ou le GPU du téléphone. Ce qui est saisi est traité sur l'appareil et n'est envoyé nulle part pour générer une réponse.",
    ],
  },
  personal: {
    heading: "Notifications et messages",
    paragraphs: [
      "Les outils Notifications et messages sont désactivés par défaut (Paramètres, Outils). Une fois activés, ils permettent au modèle de lire les notifications récentes et les SMS, et de répondre à une notification. Les notifications demandent l'accès aux notifications d'Android, les SMS la permission SMS.",
      "Les SMS sont lus quand le modèle appelle l'outil : messages reçus et envoyés, jusqu'à 90 jours en arrière (7 par défaut), avec le nom du contact quand tensai peut lire les contacts. tensai ne tient pas sa propre liste des SMS.",
      "Les notifications fonctionnent autrement. Tant que les outils sont activés et l'accès autorisé, tensai enregistre les notifications à leur arrivée, avant toute question à leur sujet, dans une liste sur le téléphone : l'application, le titre et le texte. Une entrée est gardée 24 heures. Au moment de la lecture, le modèle reçoit aussi ce qui est affiché dans le volet des notifications, y compris ce qui est arrivé avant que l'accès soit autorisé. Les notifications permanentes, de lecture multimédia et de progression sont laissées de côté, comme les applications inscrites dans Apps exclues. La liste n'est jamais sauvegardée. Désactiver les outils, retirer l'accès ou toucher Effacer les notifications gardées la supprime.",
      "Ce que les outils renvoient est remis au modèle sur le téléphone et enregistré dans la conversation, comme tout résultat d'outil. Cela ne peut sortir du téléphone que par un outil Internet, une action du téléphone, une réponse approuvée, ou la sauvegarde et le transfert Android, décrits sur cette page.",
      "Une réponse à une notification part par l'application de messagerie. À chaque fois, tensai montre d'abord l'application, la conversation et le texte exact, et n'envoie qu'après autorisation.",
      "Avec les outils Internet également activés : dès qu'une conversation a lu des notifications, des SMS, des contacts, des évènements d'agenda, le presse-papiers ou d'anciennes conversations, ou préparé un brouillon pour un contact désigné par son nom, chaque appel Internet et chaque action du téléphone dans cette conversation demande d'abord et montre ce qu'il a reçu. Une fois autorisé, ce que le modèle y a écrit (une requête de recherche, une adresse, un lieu) peut contenir ce qu'il a lu. Les faits mémorisés et la position ne déclenchent pas cette règle.",
    ],
  },
  backup: {
    heading: "Sauvegarde Android",
    paragraphs: [
      "Android peut sauvegarder les données des applications dans le compte Google du téléphone. Par défaut, tensai ne lui confie que ses réglages, qui comprennent les noms des applications exclues des notifications. Les conversations, les faits mémorisés, les résultats d'outils et les instructions générales ne s'ajoutent que si Sauvegarder les conversations avec Android est activé, dans Paramètres, Stockage. Le désactiver ne supprime pas immédiatement une copie déjà enregistrée. Android garde au plus 25 Mo par application : au-delà, la sauvegarde n'est plus mise à jour.",
      "Un transfert vers un nouveau téléphone les emporte quel que soit ce réglage, et un outil de sauvegarde tiers qui se présente comme un transfert peut en faire autant. Les modèles, les sessions sauvegardées, le jeton Hugging Face et les clés d'API de recherche ne sont jamais copiés.",
      "Avant la version 0.3.7, ce réglage n'existait pas, et Android pouvait inclure les conversations dans sa sauvegarde.",
    ],
  },
  leaves: {
    heading: "Ce qui peut en sortir, et vers qui",
    intro:
      "Certaines fonctions ont besoin du réseau. Elles ne tournent que lorsqu'elles sont activées ou demandées. Chacune envoie le nécessaire au service indiqué ci-dessous, et ce service voit l'adresse IP, comme pour toute requête web. Leurs propres politiques de confidentialité s'appliquent.",
    items: [
      {
        term: "Hugging Face",
        text: "Téléchargement des modèles. Il reçoit les requêtes pour les fichiers de modèles parcourus et téléchargés, et le jeton d'accès s'il a été ajouté pour les modèles à accès restreint.",
      },
      {
        term: "Recherche web",
        text: "Outils Internet uniquement, désactivés par défaut. DuckDuckGo par défaut, avec Wikipedia et Marginalia en repli, ou Tavily ou Brave avec une clé personnelle (la clé part chez ce fournisseur). Le fournisseur reçoit la requête de recherche. Le modèle écrit la requête à partir de toute la conversation, qui peut inclure des résultats d'autres outils (notifications, SMS, agenda, contacts, presse-papiers) : elle peut donc contenir tout ce qui figure dans le chat. Dès qu'une conversation a lu des données personnelles, chaque recherche demande d'abord.",
      },
      {
        term: "Pages à lire",
        text: "Outils Internet uniquement. L'outil web_fetch ouvre une page en HTTPS uniquement. Une adresse écrite dans la conversation par la personne ou renvoyée par une recherche est lue tout de suite, toute autre demande d'abord, et dès qu'une conversation a lu des données personnelles, toutes demandent. Le modèle peut écrire une adresse à partir de n'importe quel élément de la conversation. Le site de la page reçoit une requête ordinaire.",
      },
      {
        term: "Open-Meteo",
        text: "Questions météo, outils Internet uniquement. Il reçoit le lieu demandé, ou la position approximative pour « ici ».",
      },
      {
        term: "Wikipedia",
        text: "Recherches, outils Internet uniquement. Elle reçoit le titre d'article ou le terme que le modèle cherche.",
      },
      {
        term: "GitHub (mises à jour)",
        text: "Uniquement après avoir répondu oui quand tensai demande s'il peut chercher les nouvelles versions (Paramètres, À propos, Rechercher les mises à jour permet de changer la réponse). Au plus une fois par jour, au lancement de l'app, il demande à api.github.com la dernière version de tensai. Après avoir touché Mettre à jour, il télécharge l'APK et son fichier SHA-256 depuis GitHub. Aucune donnée personnelle ni aucune conversation n'est envoyée ; GitHub voit l'adresse IP, comme pour toute requête web.",
      },
    ],
    outro: "tensai n'a pas de compte et n'envoie ni télémétrie ni statistiques d'usage.",
  },
  permissions: {
    heading: "Permissions Android et pourquoi",
    intro:
      "Internet et Alarmes sont accordées par Android à l'installation, sans demande. L'accès aux notifications et Installer des applis inconnues sont des interrupteurs à activer soi-même dans les réglages Android. Les autres sont demandées la première fois qu'une fonction en a besoin. Toutes sauf Internet et Alarmes peuvent être refusées ou retirées ; l'outil ou la fonction concernée cesse alors de fonctionner.",
    items: [
      {
        term: "Notifications",
        text: "Progression du chargement d'un modèle, et notification affichée pendant que tensai garde le modèle chargé actif en arrière-plan (service au premier plan).",
      },
      {
        term: "Agenda (lecture)",
        text: "L'outil read_calendar, quand une question porte sur l'emploi du temps. L'ajout d'un événement passe par l'application agenda.",
      },
      {
        term: "Contacts (lecture)",
        text: "L'outil find_contact, pour trouver la bonne personne quand un brouillon de message est demandé, et pour nommer les contacts des SMS.",
      },
      {
        term: "SMS (lecture)",
        text: "L'outil read_sms, uniquement avec les outils Notifications et messages activés.",
      },
      {
        term: "Accès aux notifications",
        text: "Les outils read_notifications et reply_notification. Android montre alors à tensai les notifications de toutes les applications ; celles des applications exclues ne sont ni gardées ni lues.",
      },
      {
        term: "Position (approximative)",
        text: "Questions météo et « ici ».",
      },
      {
        term: "Internet",
        text: "Téléchargement des modèles et, s'ils sont activés, outils Internet.",
      },
      {
        term: "Alarmes",
        text: "Programmer des alarmes et minuteurs via l'application horloge.",
      },
      {
        term: "Installer des applis inconnues",
        text: "Uniquement pour installer une mise à jour demandée. Android demande de confirmer l'installation.",
      },
      {
        term: "Applications installées",
        text: "Aucune permission en jeu. Pour proposer des actions sur le téléphone, tensai peut voir quelles applications installées savent les traiter (minuteur, alarme, agenda, messages, e-mail, navigateur, média) et lesquelles peuvent être ouvertes. Cela reste sur le téléphone, rien n'est envoyé.",
      },
    ],
    outro:
      "Pour un SMS ou un e-mail, tensai ouvre l'application avec un brouillon, et l'envoi reste manuel. La seule chose qu'il envoie est une réponse à une notification, une fois le texte exact affiché et autorisé.",
  },
  website: {
    heading: "Ce site",
    paragraphs: [
      "tensai.page ne dépose aucun cookie. Le site compte les visites avec Umami, un outil d'analyse auto-hébergé : pas de cookie, pas de suivi inter-sites, uniquement des données agrégées (pages vues, origine de la visite, pays, navigateur, clics sur les liens de téléchargement, les boutons de copie et les liens vers d'autres sites, temps de chargement et erreurs de script), jamais de donnée personnelle. Si ton navigateur envoie Do Not Track, rien n'est compté. Le choix de thème est conservé dans le stockage local du navigateur et n'en sort pas.",
      "Le site est hébergé par Cloudflare, qui traite les adresses IP des visiteurs pour délivrer les pages et protéger le site des abus.",
    ],
  },
  contact: {
    heading: "Contact",
    text: "Questions sur la confidentialité :",
  },
};

export const privacy = { en, fr };
