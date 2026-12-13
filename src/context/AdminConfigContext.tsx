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

const STORAGE_KEY = 'trader_consistente_adm_config_v2';
const LEGACY_STORAGE_KEY = 'trader_consistente_adm_config_v1';
const SUPABASE_ROW_ID = 'main';

interface AdminConfigContextValue {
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
}

const AdminConfigContext = createContext<AdminConfigContextValue | null>(null);

const mergeWithDefault = (parsed: Partial<SiteConfig>): SiteConfig => ({
  ...DEFAULT_SITE_CONFIG,
  ...parsed,
  buttons: Array.isArray(parsed.buttons) ? parsed.buttons : DEFAULT_SITE_CONFIG.buttons,
});

export const AdminConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [storageError, setStorageError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [config, setConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefault(JSON.parse(saved));
      }
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        return {
          ...mergeWithDefault(JSON.parse(legacy)),
          adminPin: '124324',
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SITE_CONFIG;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const persistLocal = (next: SiteConfig) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore local quota error if Supabase works
    }
  };

  const persistSupabase = async (next: SiteConfig): Promise<boolean> => {
    setIsSaving(true);
    try {
      const { error } = await supabase.from('site_config').upsert(
        {
          id: SUPABASE_ROW_ID,
          config: next,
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

  // Load latest config from Supabase on mount
  useEffect(() => {
    let active = true;
    const loadFromSupabase = async () => {
      try {
        const { data, error } = await supabase
          .from('site_config')
          .select('config')
          .eq('id', SUPABASE_ROW_ID)
          .maybeSingle();

        if (!active) return;

        if (!error && data?.config) {
          const merged = mergeWithDefault(data.config as Partial<SiteConfig>);
          setConfig(merged);
          persistLocal(merged);
        } else if (!error && !data) {
          // Seed Supabase with current config on first run
          await persistSupabase(config);
        }
      } catch {
        // Fallback silently to localStorage if offline
      }
    };
    loadFromSupabase();
    return () => {
      active = false;
    };
  }, []);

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

  return (
    <AdminConfigContext.Provider
      value={{
        config,
        updateConfig,
        setFullConfig,
        saveNow,
        isSaving,
        storageError,
        resetConfig,
        isAdminOpen,
        openAdmin: () => setIsAdminOpen(true),
        closeAdmin: () => setIsAdminOpen(false),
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
