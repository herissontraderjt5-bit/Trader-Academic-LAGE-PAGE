import React, { createContext, useContext, useState, useEffect } from 'react';
import { BROKER_URL, TELEGRAM_GROUP_URL, WHATSAPP_COMMUNITY_URL } from '../types';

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

interface AdminConfigContextValue {
  config: SiteConfig;
  updateConfig: (partial: Partial<SiteConfig>) => void;
  setFullConfig: (next: SiteConfig) => void;
  saveNow: () => boolean;
  storageError: string | null;
  resetConfig: () => void;
  isAdminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;
}

const AdminConfigContext = createContext<AdminConfigContextValue | null>(null);

export const AdminConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [storageError, setStorageError] = useState<string | null>(null);
  const [config, setConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_SITE_CONFIG,
          ...parsed,
          buttons: Array.isArray(parsed.buttons)
            ? parsed.buttons
            : DEFAULT_SITE_CONFIG.buttons,
        };
      }
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        const parsed = JSON.parse(legacy);
        return {
          ...DEFAULT_SITE_CONFIG,
          ...parsed,
          adminPin: '124324',
          buttons: Array.isArray(parsed.buttons)
            ? parsed.buttons
            : DEFAULT_SITE_CONFIG.buttons,
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SITE_CONFIG;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const persistConfig = (next: SiteConfig): boolean => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setStorageError(null);
      return true;
    } catch {
      setStorageError('Limite de armazenamento atingido (tente uma foto menor ou use URL).');
      return false;
    }
  };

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
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore quota errors
    }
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

  const updateConfig = (partial: Partial<SiteConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...partial };
      persistConfig(next);
      return next;
    });
  };

  const setFullConfig = (next: SiteConfig) => {
    setConfig(next);
    persistConfig(next);
  };

  const saveNow = () => persistConfig(config);

  const resetConfig = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    setStorageError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <AdminConfigContext.Provider
      value={{
        config,
        updateConfig,
        setFullConfig,
        saveNow,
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
