// Generated from locales/en.json by scripts/src/bin/i18n-types.ts;
// change the catalog and run it again rather than editing this file.

/** The shape every message catalog has, from the English source (ADR 0012). */
export interface Messages {
  readonly common: {
    readonly loading: string;
    readonly cancel: string;
    readonly close: string;
    readonly discard: string;
    readonly keepEditing: string;
    readonly failed: string;
  };
  readonly about: {
    readonly title: string;
    readonly details: {
      readonly version: string;
      readonly operatingSystem: string;
      readonly graphics: string;
      readonly license: string;
    };
    readonly versionValue: (params: {
      readonly channel: string | number;
      readonly version: string | number;
    }) => string;
    readonly unavailable: string;
    readonly copyDetails: string;
    readonly copied: string;
    readonly copyFailed: string;
    readonly linksLabel: string;
    readonly links: {
      readonly website: string;
      readonly source: string;
      readonly issues: string;
      readonly privacy: string;
      readonly sponsor: string;
    };
    readonly supportedBy: string;
    readonly disclaimer: string;
  };
  readonly picker: {
    readonly title: string;
    readonly screens: string;
    readonly windows: string;
    readonly noSources: string;
    readonly nothing: string;
    readonly audio: string;
    readonly share: string;
  };
  readonly recovery: {
    readonly problems: {
      readonly unsupported: { readonly title: string; readonly advice: string };
      readonly blank: { readonly title: string; readonly advice: string };
      readonly 'load-failed': { readonly title: string; readonly advice: string };
      readonly crashed: { readonly title: string; readonly advice: string };
    };
    readonly retry: string;
    readonly retrying: string;
    readonly clearCache: string;
    readonly cacheCleared: string;
    readonly copyDiagnostics: string;
    readonly diagnosticsCopied: string;
    readonly diagnosticsNotCopied: string;
    readonly keepsLogin: string;
  };
  readonly settings: {
    readonly title: string;
    readonly sectionsLabel: string;
    readonly unavailable: string;
    readonly restartNeeded: string;
    readonly restartNow: string;
    readonly restartTag: string;
    readonly saveFailed: string;
    readonly saved: string;
    readonly scale: (params: { readonly percent: string | number }) => string;
    readonly proxyPlaceholder: string;
    readonly defaultFolder: string;
    readonly chooseFolder: string;
    readonly fewer: string;
    readonly more: string;
    readonly useDefaultFolder: string;
    readonly pages: {
      readonly general: string;
      readonly appearance: string;
      readonly notifications: string;
      readonly spelling: string;
      readonly downloads: string;
      readonly shortcuts: string;
      readonly assistant: string;
      readonly agents: string;
      readonly network: string;
      readonly customCode: string;
      readonly advanced: string;
      readonly backup: string;
    };
    readonly advancedIntro: string;
    readonly groups: {
      readonly startup: string;
      readonly updates: string;
      readonly look: string;
      readonly window: string;
      readonly notifications: string;
      readonly screenPrivacy: string;
      readonly crashReports: string;
      readonly spellChecking: string;
      readonly spellingLanguages: string;
      readonly savingFiles: string;
      readonly afterDownloading: string;
      readonly proxy: string;
      readonly rendering: string;
      readonly memory: string;
      readonly settingsFile: string;
    };
    readonly backup: {
      readonly exportLabel: string;
      readonly exportHint: string;
      readonly importLabel: string;
      readonly importHint: string;
      readonly export: string;
      readonly import: string;
      readonly failed: string;
      readonly fileType: string;
      readonly exported: string;
      readonly exportFailed: string;
      readonly readFailed: string;
      readonly notSettings: string;
      readonly damaged: string;
      readonly confirm: string;
      readonly confirmButton: string;
      readonly replaces: string;
      readonly invalidValues: (params: { readonly count: number }) => string;
      readonly imported: string;
    };
    readonly loadNotices: {
      readonly restored: string;
      readonly defaults: string;
      readonly reset: string;
    };
    readonly problems: { readonly autostartFailed: string };
    readonly autostartReason: string;
    readonly fields: {
      readonly assistant: {
        readonly enabled: { readonly label: string; readonly description: string };
        readonly provider: {
          readonly label: string;
          readonly description: string;
          readonly options: {
            readonly none: string;
            readonly anthropic: string;
            readonly openai: string;
            readonly server: string;
          };
        };
        readonly model: { readonly label: string; readonly description: string };
        readonly autoSuggest: { readonly label: string; readonly description: string };
        readonly summaries: { readonly label: string; readonly description: string };
        readonly summarizeFrom: {
          readonly label: string;
          readonly description: string;
          readonly before: string;
          readonly after: string;
        };
        readonly chats: {
          readonly label: string;
          readonly description: string;
          readonly options: { readonly all: string; readonly chosen: string };
        };
        readonly messages: { readonly label: string; readonly description: string };
        readonly server: { readonly label: string; readonly description: string };
      };
      readonly agents: {
        readonly enabled: { readonly label: string; readonly description: string };
      };
      readonly general: {
        readonly startMinimized: {
          readonly label: string;
          readonly description: string;
          readonly descriptionMac: string;
        };
        readonly autostart: { readonly label: string; readonly description: string };
        readonly betaUpdates: { readonly label: string; readonly description: string };
        readonly doNotDisturb: { readonly label: string; readonly description: string };
        readonly closeToTray: {
          readonly label: string;
          readonly labelMac: string;
          readonly description: string;
          readonly descriptionMac: string;
        };
      };
      readonly spelling: {
        readonly enabled: { readonly label: string; readonly description: string };
      };
      readonly appearance: {
        readonly theme: {
          readonly label: string;
          readonly description: string;
          readonly options: {
            readonly system: string;
            readonly light: string;
            readonly dark: string;
          };
        };
        readonly autoHideMenuBar: { readonly label: string; readonly description: string };
        readonly trayIcon: {
          readonly label: string;
          readonly labelMac: string;
          readonly description: string;
          readonly options: {
            readonly color: string;
            readonly auto: string;
            readonly light: string;
            readonly dark: string;
          };
        };
        readonly zoom: { readonly label: string; readonly description: string };
        readonly compactSidebar: { readonly label: string; readonly description: string };
      };
      readonly reliability: {
        readonly hardwareAcceleration: { readonly label: string; readonly description: string };
        readonly displayBackend: {
          readonly label: string;
          readonly description: string;
          readonly options: {
            readonly auto: string;
            readonly wayland: string;
            readonly x11: string;
          };
        };
        readonly diskCacheMb: {
          readonly label: string;
          readonly description: string;
          readonly options: {
            readonly '128': string;
            readonly '256': string;
            readonly '512': string;
            readonly '1024': string;
            readonly auto: string;
          };
        };
        readonly jsHeapMb: {
          readonly label: string;
          readonly description: string;
          readonly options: {
            readonly '2048': string;
            readonly '4096': string;
            readonly '8192': string;
            readonly auto: string;
          };
        };
        readonly hardwareVideoDecoding: { readonly label: string; readonly description: string };
      };
      readonly privacy: {
        readonly crashReports: {
          readonly label: string;
          readonly description: string;
          readonly options: { readonly off: string; readonly local: string; readonly ask: string };
        };
        readonly notificationSender: { readonly label: string; readonly description: string };
        readonly notificationText: { readonly label: string; readonly description: string };
        readonly blurWhenUnfocused: { readonly label: string; readonly description: string };
        readonly blurWhenIdle: { readonly label: string; readonly description: string };
        readonly unreadWhileHidden: { readonly label: string; readonly description: string };
      };
      readonly network: {
        readonly proxyMode: {
          readonly label: string;
          readonly description: string;
          readonly options: {
            readonly system: string;
            readonly direct: string;
            readonly manual: string;
          };
        };
        readonly proxyServer: { readonly label: string; readonly description: string };
      };
      readonly downloads: {
        readonly askWhere: { readonly label: string; readonly description: string };
        readonly folder: { readonly label: string; readonly description: string };
        readonly openWhenDone: { readonly label: string; readonly description: string };
      };
    };
  };
  readonly welcome: {
    readonly title: string;
    readonly intro: string;
    readonly guide: string;
    readonly language: string;
    readonly languageNote: string;
    readonly spelling: string;
    readonly spellingNote: string;
    readonly spellingNoteMac: string;
    readonly look: string;
    readonly closing: string;
    readonly notifications: string;
    readonly notificationsNote: string;
    readonly start: string;
    readonly unavailable: string;
  };
  readonly trace: {
    readonly confirm: string;
    readonly confirmDetail: string;
    readonly choose: string;
    readonly saved: string;
    readonly savedDetail: string;
    readonly failed: string;
    readonly failedDetail: string;
  };
  readonly report: {
    readonly issueTitle: string;
    readonly crashTitle: string;
    readonly crashTitleWith: (params: { readonly fingerprint: string | number }) => string;
    readonly crashWhatHappened: string;
    readonly title: string;
    readonly intro: string;
    readonly description: string;
    readonly placeholder: string;
    readonly diagnostics: string;
    readonly diagnosticsHint: string;
    readonly open: string;
    readonly opened: string;
    readonly failed: string;
    readonly copy: string;
    readonly copied: string;
    readonly copyFailed: string;
    readonly slow: string;
    readonly slowHint: string;
    readonly trace: string;
    readonly discard: string;
    readonly diagnosticsFailed: string;
    readonly traceFailed: string;
  };
  readonly accounts: {
    readonly defaultName: string;
    readonly numberedName: (params: { readonly position: string | number }) => string;
    readonly title: string;
    readonly hint: string;
    readonly listLabel: string;
    readonly addAccount: string;
    readonly added: (params: { readonly name: string | number }) => string;
    readonly off: string;
    readonly shown: string;
    readonly name: string;
    readonly color: string;
    readonly groups: {
      readonly identity: string;
      readonly activity: string;
      readonly network: string;
      readonly remove: string;
    };
    readonly colors: {
      readonly green: string;
      readonly blue: string;
      readonly purple: string;
      readonly orange: string;
      readonly red: string;
      readonly teal: string;
    };
    readonly mute: string;
    readonly muteHint: string;
    readonly muted: string;
    readonly run: string;
    readonly runHint: string;
    readonly proxy: string;
    readonly proxyPlaceholder: string;
    readonly proxyHint: string;
    readonly proxyInvalid: string;
    readonly save: string;
    readonly remove: string;
    readonly removeLabel: string;
    readonly refused: string;
    readonly removeRefused: string;
    readonly failed: string;
    readonly unavailable: string;
    readonly permissions: {
      readonly title: string;
      readonly camera: string;
      readonly microphone: string;
      readonly notifications: string;
      readonly screen: string;
      readonly allowed: string;
      readonly asks: string;
      readonly notificationsState: string;
      readonly screenState: string;
      readonly forget: string;
    };
    readonly discard: string;
    readonly unsaved: string;
  };
  readonly sidebar: {
    readonly label: string;
    readonly muted: string;
    readonly unread: (params: { readonly count: number }) => string;
    readonly badgeOverflow: (params: { readonly max: string | number }) => string;
    readonly compact: string;
    readonly sharing: string;
    readonly stopSharing: (params: { readonly name: string | number }) => string;
    readonly full: string;
    readonly doNotDisturb: string;
    readonly addAccount: string;
  };
  readonly assistant: {
    readonly providerTitles: {
      readonly anthropic: string;
      readonly openai: string;
      readonly server: string;
    };
    readonly settings: {
      readonly intro: string;
      readonly where: string;
      readonly whereHint: string;
      readonly notSetUp: string;
      readonly ready: (params: { readonly provider: string | number }) => string;
      readonly pills: {
        readonly needsKey: string;
        readonly keySaved: string;
        readonly notSetUp: string;
        readonly addressSaved: string;
      };
      readonly groups: { readonly inChats: string; readonly chats: string };
      readonly anthropic: {
        readonly title: string;
        readonly description: string;
        readonly company: string;
        readonly getKey: string;
      };
      readonly openai: {
        readonly title: string;
        readonly description: string;
        readonly company: string;
        readonly getKey: string;
      };
      readonly key: {
        readonly label: string;
        readonly placeholder: string;
        readonly save: string;
        readonly forget: string;
        readonly replace: string;
        readonly cancel: string;
        readonly test: string;
        readonly saved: string;
        readonly testing: string;
        readonly works: string;
        readonly cannotKeep: string;
        readonly empty: string;
        readonly saveFailed: string;
      };
      readonly server: {
        readonly title: string;
        readonly description: string;
        readonly find: string;
        readonly finding: string;
        readonly none: string;
        readonly found: (params: {
          readonly models: string | number;
          readonly server: string | number;
        }) => string;
        readonly use: string;
        readonly noModels: string;
        readonly address: string;
        readonly addressPlaceholder: string;
        readonly saveAddress: string;
        readonly badAddress: string;
        readonly current: (params: { readonly server: string | number }) => string;
        readonly keyLabel: string;
        readonly keyHint: string;
        readonly findFailed: string;
      };
      readonly model: {
        readonly auto: string;
        readonly autoNamed: (params: { readonly model: string | number }) => string;
      };
      readonly privacy: {
        readonly noChats: string;
        readonly listed: string;
        readonly unnamed: string;
        readonly remove: string;
        readonly removeLabel: (params: { readonly chat: string | number }) => string;
        readonly chat: (params: {
          readonly account: string | number;
          readonly chat: string | number;
        }) => string;
        readonly addOpenChat: string;
        readonly noOpenChat: string;
        readonly sent: {
          readonly none: string;
          readonly here: string;
          readonly away: (params: {
            readonly company: string | number;
            readonly messages: string | number;
          }) => string;
        };
      };
      readonly unavailable: string;
      readonly discard: string;
    };
    readonly bar: {
      readonly label: string;
      readonly suggestions: string;
      readonly use: string;
      readonly collapse: string;
      readonly expand: string;
      readonly folded: string;
      readonly writing: string;
      readonly summarizing: string;
      readonly summaryTitle: (params: { readonly count: number }) => string;
      readonly summaryReady: (params: { readonly count: number }) => string;
      readonly closeSummary: string;
      readonly summaryCovers: (params: { readonly count: number }) => string;
      readonly summaryDeclined: string;
      readonly nothingToSummarize: string;
      readonly replaced: string;
      readonly declined: string;
      readonly noSuggestions: string;
      readonly retry: string;
      readonly close: string;
      readonly undo: string;
      readonly hints: {
        readonly label: string;
        readonly later: string;
        readonly never: string;
        readonly spelling: { readonly text: string; readonly action: string };
        readonly blurWhenIdle: { readonly text: string; readonly action: string };
      };
      readonly styles: {
        readonly polish: string;
        readonly shorten: string;
        readonly elaborate: string;
        readonly soften: string;
        readonly formalize: string;
      };
      readonly styleHints: {
        readonly polish: string;
        readonly shorten: string;
        readonly elaborate: string;
        readonly soften: string;
        readonly formalize: string;
      };
      readonly done: {
        readonly polish: string;
        readonly shorten: string;
        readonly elaborate: string;
        readonly soften: string;
        readonly formalize: string;
      };
      readonly setUp: string;
      readonly pasteKey: string;
      readonly openSettings: string;
    };
    readonly status: {
      readonly setUp: string;
      readonly address: string;
      readonly key: (params: { readonly provider: string | number }) => string;
      readonly noModel: (params: { readonly provider: string | number }) => string;
      readonly server: string;
      readonly nothing: string;
      readonly draftChanged: string;
      readonly notAllowed: string;
    };
    readonly problems: {
      readonly auth: (params: { readonly provider: string | number }) => string;
      readonly rateLimited: (params: { readonly provider: string | number }) => string;
      readonly network: (params: { readonly provider: string | number }) => string;
      readonly timeout: (params: { readonly provider: string | number }) => string;
      readonly refused: string;
      readonly badRequest: (params: { readonly provider: string | number }) => string;
      readonly cancelled: string;
      readonly failed: string;
    };
    readonly welcome: {
      readonly title: string;
      readonly intro: string;
      readonly local: (params: { readonly server: string | number }) => string;
      readonly localHint: string;
      readonly anthropic: string;
      readonly openai: string;
      readonly keyHint: string;
      readonly later: string;
      readonly laterHint: string;
      readonly done: string;
    };
    readonly composer: {
      readonly label: string;
      readonly more: string;
      readonly settings: string;
      readonly model: (params: { readonly model: string | number }) => string;
      readonly noModel: string;
    };
  };
  readonly agents: {
    readonly intro: string;
    readonly access: string;
    readonly address: string;
    readonly addressHint: string;
    readonly copy: string;
    readonly off: string;
    readonly portTaken: (params: { readonly port: string | number }) => string;
    readonly newPort: string;
    readonly sent: (params: {
      readonly chat: string | number;
      readonly token: string | number;
    }) => string;
    readonly revokedToken: string;
    readonly problems: {
      readonly invalid: string;
      readonly noChats: string;
      readonly unknownAccount: string;
      readonly invalidPhone: string;
      readonly chatsNeeded: string;
      readonly sendingNumber: string;
      readonly sendingExpiry: string;
      readonly tooMany: string;
    };
    readonly tokens: {
      readonly title: string;
      readonly none: string;
      readonly create: string;
      readonly revoke: string;
      readonly remove: (params: { readonly item: string | number }) => string;
      readonly removeMark: string;
      readonly allChats: string;
      readonly unnamedChat: string;
      readonly expires: (params: { readonly date: string | number }) => string;
      readonly neverExpires: string;
      readonly expired: string;
      readonly lastUsed: (params: { readonly date: string | number }) => string;
      readonly neverUsed: string;
      readonly unlimited: string;
      readonly limits: (params: { readonly calls: string | number }) => string;
      readonly sendLimits: (params: {
        readonly day: string | number;
        readonly minute: string | number;
      }) => string;
    };
    readonly form: {
      readonly title: string;
      readonly name: string;
      readonly namePlaceholder: string;
      readonly accounts: string;
      readonly scopes: string;
      readonly presets: { readonly read: string; readonly draft: string; readonly custom: string };
      readonly chats: string;
      readonly allChats: string;
      readonly listedChats: string;
      readonly chatName: string;
      readonly chatPhone: string;
      readonly chatHint: string;
      readonly addChat: string;
      readonly addOpenChat: string;
      readonly noOpenChat: string;
      readonly limits: string;
      readonly callsPerMinute: string;
      readonly sendsPerMinute: string;
      readonly sendsPerDay: string;
      readonly unlimited: string;
      readonly unlimitedSending: string;
      readonly notify: string;
      readonly expiry: string;
      readonly expiryOptions: {
        readonly '1': string;
        readonly '7': string;
        readonly '30': string;
        readonly '90': string;
        readonly never: string;
      };
      readonly sendWarning: string;
      readonly create: string;
      readonly cancel: string;
      readonly failed: string;
      readonly discard: string;
    };
    readonly created: {
      readonly title: string;
      readonly once: string;
      readonly claudeCode: string;
      readonly other: string;
      readonly done: string;
    };
    readonly scopes: {
      readonly 'chat:read-unread-summary': string;
      readonly 'chat:read-active': string;
      readonly 'chat:open': string;
      readonly 'composer:read-draft': string;
      readonly 'composer:insert-draft': string;
      readonly 'messages:send': string;
    };
    readonly activity: {
      readonly title: string;
      readonly none: string;
      readonly entry: (params: {
        readonly account: string | number;
        readonly result: string | number;
        readonly time: string | number;
        readonly token: string | number;
        readonly tool: string | number;
      }) => string;
      readonly note: string;
    };
    readonly trayStop: string;
    readonly unavailable: string;
  };
  readonly headless: {
    readonly agents: (params: { readonly address: string | number }) => string;
    readonly scan: (params: { readonly account: string | number }) => string;
    readonly linked: (params: { readonly account: string | number }) => string;
    readonly notTerminal: (params: { readonly account: string | number }) => string;
    readonly needsBackend: string;
  };
  readonly chatList: { readonly label: string; readonly hint: string };
  readonly notifications: {
    readonly titled: (params: {
      readonly account: string | number;
      readonly title: string | number;
    }) => string;
    readonly hiddenSender: string;
    readonly hiddenText: string;
    readonly replyPlaceholder: string;
  };
  readonly downloads: {
    readonly title: string;
    readonly empty: string;
    readonly progress: (params: {
      readonly received: string | number;
      readonly total: string | number;
    }) => string;
    readonly paused: (params: { readonly received: string | number }) => string;
    readonly bytes: (params: { readonly size: string | number }) => string;
    readonly kilobytes: (params: { readonly size: string | number }) => string;
    readonly megabytes: (params: { readonly size: string | number }) => string;
    readonly gigabytes: (params: { readonly size: string | number }) => string;
    readonly completed: string;
    readonly cancelled: string;
    readonly interrupted: string;
    readonly pause: string;
    readonly resume: string;
    readonly cancel: string;
    readonly show: string;
    readonly clear: string;
    readonly actionLabel: (params: {
      readonly action: string | number;
      readonly file: string | number;
    }) => string;
    readonly kept: string;
    readonly unavailable: string;
  };
  readonly customCode: {
    readonly warning: string;
    readonly enabled: string;
    readonly enabledHint: string;
    readonly groups: { readonly use: string; readonly code: string };
    readonly scope: string;
    readonly allAccounts: string;
    readonly scopeAll: string;
    readonly shared: string;
    readonly sharedParts: { readonly css: string; readonly js: string; readonly both: string };
    readonly show: string;
    readonly hide: string;
    readonly editShared: string;
    readonly css: string;
    readonly cssFor: (params: { readonly scope: string | number }) => string;
    readonly cssHint: string;
    readonly js: string;
    readonly jsFor: (params: { readonly scope: string | number }) => string;
    readonly jsHint: string;
    readonly save: string;
    readonly saved: string;
    readonly failed: string;
    readonly discard: string;
    readonly unavailable: string;
  };
  readonly shortcuts: {
    readonly global: string;
    readonly globalHint: string;
    readonly none: string;
    readonly remove: string;
    readonly notRegistered: string;
    readonly change: string;
    readonly reset: string;
    readonly press: string;
    readonly invalid: string;
    readonly switchEndsInOne: string;
    readonly taken: (params: { readonly action: string | number }) => string;
    readonly shortcut: string;
    readonly action: string;
    readonly actions: {
      readonly settings: string;
      readonly shortcuts: string;
      readonly switchAccount: string;
      readonly privacyScreen: string;
      readonly zoomIn: string;
      readonly zoomOut: string;
      readonly actualSize: string;
      readonly reload: string;
      readonly fullScreen: string;
      readonly devTools: string;
      readonly undo: string;
      readonly redo: string;
      readonly cut: string;
      readonly copy: string;
      readonly paste: string;
      readonly pastePlain: string;
      readonly selectAll: string;
      readonly minimize: string;
      readonly close: string;
      readonly downloads: string;
      readonly toggleWindow: string;
      readonly hide: string;
      readonly quit: string;
    };
  };
  readonly spellingLanguages: {
    readonly system: (params: { readonly names: string | number }) => string;
    readonly systemHint: (params: { readonly max: string | number }) => string;
    readonly noSystem: string;
    readonly noSystemHint: (params: { readonly max: string | number }) => string;
    readonly chosen: (params: { readonly count: number }) => string;
    readonly limit: (params: { readonly max: string | number }) => string;
    readonly limitReached: string;
    readonly useSystem: string;
    readonly search: string;
    readonly noMatch: string;
    readonly macosLabel: string;
    readonly macos: string;
    readonly downloading: string;
    readonly downloaded: string;
    readonly downloadingCount: (params: { readonly count: number }) => string;
    readonly failed: string;
    readonly retry: string;
    readonly dictionaries: string;
    readonly dictionariesHint: (params: { readonly folder: string | number }) => string;
    readonly showFolder: string;
    readonly removeUnused: string;
    readonly unused: (params: { readonly count: number }) => string;
  };
  readonly contextMenu: {
    readonly noSuggestions: string;
    readonly addToDictionary: string;
    readonly checkSpelling: string;
    readonly languages: string;
  };
  readonly proxyLogin: {
    readonly title: string;
    readonly asks: (params: { readonly host: string | number }) => string;
    readonly failed: string;
    readonly username: string;
    readonly password: string;
    readonly remember: string;
    readonly rememberHint: string;
    readonly cannotRemember: string;
    readonly signIn: string;
    readonly unavailable: string;
  };
  readonly badge: { readonly unread: (params: { readonly count: number }) => string };
  readonly tray: {
    readonly tooltip: string;
    readonly unread: (params: { readonly count: number }) => string;
    readonly show: string;
    readonly hide: string;
    readonly settings: string;
    readonly doNotDisturb: string;
    readonly privacyScreen: string;
    readonly sharing: string;
    readonly stopSharing: (params: { readonly account: string | number }) => string;
    readonly mutedAccount: (params: { readonly name: string | number }) => string;
    readonly quit: string;
  };
  readonly menu: {
    readonly file: string;
    readonly view: string;
    readonly account: string;
    readonly actualSize: string;
    readonly privacyScreen: string;
    readonly zoomIn: string;
    readonly zoomOut: string;
    readonly reload: string;
    readonly clearCache: string;
    readonly logOut: string;
    readonly addAccount: string;
    readonly manageAccounts: string;
    readonly removeAccount: string;
    readonly doNotDisturb: string;
    readonly muteAccount: string;
    readonly about: (params: { readonly product: string | number }) => string;
    readonly settings: string;
    readonly shortcuts: string;
    readonly downloads: string;
    readonly edit: string;
    readonly window: string;
    readonly reportProblem: string;
    readonly troubleshoot: string;
  };
  readonly windows: {
    readonly about: string;
    readonly settings: string;
    readonly picker: string;
    readonly accounts: string;
    readonly downloads: string;
    readonly welcome: string;
    readonly report: string;
    readonly proxyLogin: string;
    readonly offline: (params: { readonly pageTitle: string | number }) => string;
  };
  readonly dialogs: {
    readonly logOut: {
      readonly message: string;
      readonly detail: string;
      readonly confirm: string;
    };
    readonly removeAccount: {
      readonly message: (params: { readonly name: string | number }) => string;
      readonly detail: string;
      readonly confirm: string;
    };
    readonly unsafeStart: {
      readonly message: string;
      readonly detail: string;
      readonly guide: string;
    };
    readonly crashReview: {
      readonly message: string;
      readonly detail: (params: { readonly report: string | number }) => string;
      readonly report: string;
      readonly copy: string;
    };
    readonly installUpdate: {
      readonly message: (params: { readonly version: string | number }) => string;
      readonly detail: string;
      readonly install: string;
      readonly later: string;
    };
    readonly media: {
      readonly devices: { readonly audio: string; readonly video: string };
      readonly request: (params: {
        readonly account: string | number;
        readonly devices: string | number;
      }) => string;
      readonly detail: string;
      readonly allow: string;
      readonly deny: string;
      readonly systemRefused: (params: { readonly device: string | number }) => string;
      readonly systemRefusedDetail: string;
    };
  };
  readonly notices: {
    readonly safeMode: string;
    readonly gpuCrashes: string;
    readonly whatsAppReloaded: string;
    readonly newRelease: (params: { readonly version: string | number }) => string;
    readonly downloaded: (params: { readonly name: string | number }) => string;
    readonly downloadFailed: (params: { readonly name: string | number }) => string;
    readonly saved: (params: { readonly name: string | number }) => string;
    readonly closedToTray: string;
    readonly closedToMenuBar: string;
  };
}
