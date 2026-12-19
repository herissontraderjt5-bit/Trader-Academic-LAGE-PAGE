import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { BROKER_URL, TELEGRAM_GROUP_URL, WHATSAPP_COMMUNITY_URL } from '../types';
import { supabase } from '../lib/supabase';

export type ButtonIconType = 'sparkles' | 'send' | 'message' | 'phone' | 'external' | 'trending' | 'award' | 'shield';

export interface ActionButtonConfig {
  id: string;
  label: string;
  sublabel: string;
  url: string;
  bgColor: string;
  bgGradientTo: string;
  textColor: string;
  icon: ButtonIconType;
  enabled: boolean;
}

export interface SiteConfig {
  brandName: string;
  brandSubtitle: string;
  photoUrl: string;
  photoBorderColor: string;
  bgColor: string;
  accentColor: string;
  showB3Ticker: boolean;
  adminPin: string;
  buttons: ActionButtonConfig[];
}

export interface AccountSummary {
  id: string;
  brandName: string;
  adminPin: string;
  updatedAt?: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  brandName: 'TRADER CONSISTENTE',
  brandSubtitle: 'Operações Profissionais · Análise Técnica & Inteligência de Mercado',
  photoUrl: '/profile.png',
  photoBorderColor: '#f59e0b',
  bgColor: '#070B12',
  accentColor: '#f59e0b',
  showB3Ticker: true,
  adminPin: '124324',
  buttons: [
    {
      id: 'btn-broker',
      label: 'Cadastro HIOVE',
      sublabel: 'Corretora Oficial',
      url: BROKER_URL,
      bgColor: '#7c3aed',
      bgGradientTo: '#c026d3',
      textColor: '#ffffff',
      icon: 'sparkles',
      enabled: true,
    },
    {
      id: 'btn-telegram',
      label: 'Grupo Telegram',
      sublabel: 'Sinais VIP',
      url: TELEGRAM_GROUP_URL,
      bgColor: '#229ED9',
      bgGradientTo: '#1c84b5',
      textColor: '#ffffff',
      icon: 'send',
      enabled: true,
    },
    {
      id: 'btn-whatsapp',
      label: 'Comunidade WhatsApp',
      sublabel: 'Grupo Oficial VIP',
      url: WHATSAPP_COMMUNITY_URL,
      bgColor: '#10b981',
      bgGradientTo: '#16a34a',
      textColor: '#ffffff',
      icon: 'message',
      enabled: true,
    },
  ],
};

export const sanitizeSlug = (raw: string): string =>
  raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getInitialAccountId = (): string => {
  if (typeof window === 'undefined') return 'main';
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('p');
  if (fromQuery) {
    const clean = sanitizeSlug(fromQuery);
    if (clean) return clean;
  }
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (path && path !== 'index.html' && !path.includes('.')) {
    const cleanPath = sanitizeSlug(path);
    if (cleanPath) return cleanPath;
  }
  return 'main';
};

const STORAGE_PREFIX = 'trader_consistente_adm_config_v2_';
const LEGACY_STORAGE_KEY = 'trader_consistente_adm_config_v1';

interface AdminConfigContextValue {
  accountId: string;
  isMasterAccount: boolean;
  isLoadingAccount: boolean;
  accountNotFound: boolean;
  config: SiteConfig;
  updateConfig: (partial: Partial<SiteConfig>) => void;
  setFullConfig: (next: SiteConfig) => void;
  saveNow: () => Promise<boolean>;
  isSaving: boolean;
  storageError: string | null;
  resetConfig: () => void;
  isAdminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;
  pendingExternalLink: { url: string; label: string } | null;
  setPendingExternalLink: (link: { url: string; label: string } | null) => void;
  listAccounts: () => Promise<AccountSummary[]>;
  createAccount: (slug: string, brandName: string, adminPin: string, copyCurrentButtons?: boolean) => Promise<{ ok: boolean; error?: string; slug?: string }>;
  deleteAccount: (slug: string) => Promise<{ ok: boolean; error?: string }>;
}

const AdminConfigContext = createContext<AdminConfigContextValue | null>(null);

const mergeWithDefault = (parsed: Partial<SiteConfig>): SiteConfig => ({
  ...DEFAULT_SITE_CONFIG,
  ...parsed,
  buttons: Array.isArray(parsed.buttons) ? parsed.buttons : DEFAULT_SITE_CONFIG.buttons,
});

export const AdminConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accountId] = useState<string>(() => getInitialAccountId());
  const isMasterAccount = accountId === 'main';
  const storageKey = `${STORAGE_PREFIX}${accountId}`;

  const [storageError, setStorageError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [accountNotFound, setAccountNotFound] = useState(false);
  const [isLoadingAccount, setIsLoadingAccount] = useState<boolean>(() => {
    if (accountId === 'main') return false;
    try {
      return !localStorage.getItem(storageKey);
    } catch {
      return true;
    }
  });
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [config, setConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        return mergeWithDefault(JSON.parse(saved));
      }
      if (accountId === 'main') {
        const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacy) {
          return {
            ...mergeWithDefault(JSON.parse(legacy)),
            adminPin: '124324',
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    if (accountId !== 'main') {
      return {
        ...DEFAULT_SITE_CONFIG,
        brandName: accountId.toUpperCase(),
        brandSubtitle: '',
        buttons: [],
      };
    }
    return DEFAULT_SITE_CONFIG;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(() => {
    if (typeof window !== 'undefined' && accountId !== 'main') {
      const params = new URLSearchParams(window.location.search);
      return params.get('editar') === '1';
    }
    return false;
  });
  const [pendingExternalLink, setPendingExternalLink] = useState<{ url: string; label: string } | null>(null);

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('editar')) {
        url.searchParams.delete('editar');
        window.history.replaceState({}, '', url.toString());
      }
    }
  };

  const persistLocal = (next: SiteConfig) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // ignore local quota error if Supabase works
    }
  };

  const getRowId = (id: string) => `lage_page_${id}`;

  const persistSupabase = async (next: SiteConfig, targetId = accountId): Promise<boolean> => {
    setIsSaving(true);
    try {
      const { error } = await supabase.from('app_settings').upsert(
        {
          id: getRowId(targetId),
          weights: next,
          thresholds: {
            brandName: next.brandName,
            adminPin: next.adminPin,
            updatedAt: Date.now(),
          },
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );
      if (error) {
        setStorageError(`Erro ao salvar no Supabase: ${error.message}`);
        return false;
      }
      setStorageError(null);
      return true;
    } catch (err) {
      setStorageError(err instanceof Error ? err.message : 'Erro de conexão com o Supabase.');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  // Load latest config for this accountId from Supabase on mount
  useEffect(() => {
    let active = true;
    const loadFromSupabase = async () => {
      try {
        const { data, error } = await supabase
          .from('app_settings')
          .select('weights')
          .eq('id', getRowId(accountId))
          .maybeSingle();

        if (!active) return;

        if (!error && data?.weights && typeof data.weights === 'object') {
          const merged = mergeWithDefault(data.weights as Partial<SiteConfig>);
          setAccountNotFound(false);
          setConfig(merged);
          persistLocal(merged);
        } else if (!error && !data) {
          if (accountId === 'main') {
            await persistSupabase(config, 'main');
          } else {
            setAccountNotFound(true);
            try {
              localStorage.removeItem(storageKey);
            } catch {
              // ignore
            }
          }
        }
      } catch {
        // Fallback silently to localStorage if offline
      } finally {
        if (active) setIsLoadingAccount(false);
      }
    };
    loadFromSupabase();
    return () => {
      active = false;
    };
  }, [accountId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.altKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    const handleHashChange = () => {
      if (window.location.hash === '#adm') {
        setIsAdminOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    persistLocal(config);
  }, [config]);

  useEffect(() => {
    document.title = `${config.brandName} | Mercado Financeiro & Consistência`;
  }, [config.brandName]);

  useEffect(() => {
    const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (iconLink && config.photoUrl) {
      iconLink.href = config.photoUrl;
    }
  }, [config.photoUrl]);

  const scheduleSupabaseSave = (next: SiteConfig) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      persistSupabase(next);
    }, 500);
  };

  const updateConfig = (partial: Partial<SiteConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...partial };
      persistLocal(next);
      scheduleSupabaseSave(next);
      return next;
    });
  };

  const setFullConfig = (next: SiteConfig) => {
    setConfig(next);
    persistLocal(next);
    persistSupabase(next);
  };

  const saveNow = async (): Promise<boolean> => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    persistLocal(config);
    return persistSupabase(config);
  };

  const resetConfig = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    setStorageError(null);
    persistLocal(DEFAULT_SITE_CONFIG);
    persistSupabase(DEFAULT_SITE_CONFIG);
  };

  const listAccounts = async (): Promise<AccountSummary[]> => {
    const { data, error } = await supabase
      .from('app_settings')
      .select('id, weights, updated_at')
      .like('id', 'lage_page_%')
      .order('updated_at', { ascending: false });

    if (error || !data) return [];

    return data.map((row) => {
      const slug = String(row.id).replace(/^lage_page_/, '');
      const cfg = (row.weights || {}) as Partial<SiteConfig>;
      return {
        id: slug,
        brandName: cfg.brandName || slug,
        adminPin: cfg.adminPin || '124324',
        updatedAt: row.updated_at as string | undefined,
      };
    });
  };

  const createAccount = async (
    rawSlug: string,
    brandName: string,
    adminPin: string,
    copyCurrentButtons = true
  ): Promise<{ ok: boolean; error?: string; slug?: string }> => {
    const slug = sanitizeSlug(rawSlug);
    if (!slug || slug === 'main') {
      return { ok: false, error: 'Escolha um identificador válido (ex: joao, maria-trader).' };
    }

    const rowId = getRowId(slug);
    const { data: existing } = await supabase
      .from('app_settings')
      .select('id')
      .eq('id', rowId)
      .maybeSingle();

    if (existing) {
      return { ok: false, error: `Já existe uma conta com o link "${slug}".` };
    }

    const newConfig: SiteConfig = {
      ...DEFAULT_SITE_CONFIG,
      brandName: brandName.trim() || slug.toUpperCase(),
      adminPin: adminPin.trim() || '1234',
      buttons: copyCurrentButtons
        ? config.buttons.map((b) => ({ ...b }))
        : DEFAULT_SITE_CONFIG.buttons.map((b) => ({ ...b })),
    };

    const { error } = await supabase.from('app_settings').insert({
      id: rowId,
      weights: newConfig,
      thresholds: {
        brandName: newConfig.brandName,
        adminPin: newConfig.adminPin,
        updatedAt: Date.now(),
      },
      updated_at: new Date().toISOString(),
    });

    if (error) {
      return { ok: false, error: error.message };
    }

    return { ok: true, slug };
  };

  const deleteAccount = async (slug: string): Promise<{ ok: boolean; error?: string }> => {
    if (slug === 'main') {
      return { ok: false, error: 'A conta principal não pode ser excluída.' };
    }
    const { error } = await supabase.from('app_settings').delete().eq('id', getRowId(slug));
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  };

  return (
    <AdminConfigContext.Provider
      value={{
        accountId,
        isMasterAccount,
        isLoadingAccount,
        accountNotFound,
        config,
        updateConfig,
        setFullConfig,
        saveNow,
        isSaving,
        storageError,
        resetConfig,
        isAdminOpen,
        openAdmin: () => setIsAdminOpen(true),
        closeAdmin: handleCloseAdmin,
        pendingExternalLink,
        setPendingExternalLink,
        listAccounts,
        createAccount,
        deleteAccount,
      }}
    >
      {children}
    </AdminConfigContext.Provider>
  );
};

export const useSiteConfig = (): AdminConfigContextValue => {
  const ctx = useContext(AdminConfigContext);
  if (!ctx) {
    throw new Error('useSiteConfig must be used inside AdminConfigProvider');
  }
  return ctx;
};
