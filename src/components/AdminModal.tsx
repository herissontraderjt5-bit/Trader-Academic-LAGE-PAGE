import React, { useState, useRef, useEffect } from 'react';
import {
  useSiteConfig,
  ActionButtonConfig,
  ButtonIconType,
  AccountSummary,
  sanitizeSlug,
} from '../context/AdminConfigContext';
import {
  X,
  Lock,
  Upload,
  Plus,
  Trash2,
  RotateCcw,
  Download,
  UploadCloud,
  Check,
  Palette,
  Link2,
  User,
  Sliders,
  Eye,
  EyeOff,
  Users,
  Copy,
  ExternalLink,
} from 'lucide-react';

const ICON_OPTIONS: { value: ButtonIconType; label: string }[] = [
  { value: 'sparkles', label: 'Brilho / Corretora' },
  { value: 'send', label: 'Avião / Telegram' },
  { value: 'message', label: 'Chat / WhatsApp' },
  { value: 'phone', label: 'Telefone / Suporte' },
  { value: 'trending', label: 'Gráfico / Trade' },
  { value: 'award', label: 'Troféu / VIP' },
  { value: 'shield', label: 'Escudo / Seguro' },
  { value: 'external', label: 'Link Externo' },
];

export const AdminModal: React.FC = () => {
  const {
    accountId,
    isMasterAccount,
    config,
    updateConfig,
    setFullConfig,
    saveNow,
    isSaving,
    storageError,
    resetConfig,
    isAdminOpen,
    closeAdmin,
    listAccounts,
    createAccount,
    deleteAccount,
  } = useSiteConfig();

  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<'perfil' | 'botoes' | 'aparencia' | 'contas' | 'sistema'>('perfil');
  const [savedNotice, setSavedNotice] = useState(false);
  const [importText, setImportText] = useState('');
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Multi-account state
  const [accounts, setAccounts] = useState<AccountSummary[]>([]);
  const [loadingAccounts, setLoadingAccounts] = useState(false);
  const [newSlug, setNewSlug] = useState('');
  const [newBrandName, setNewBrandName] = useState('');
  const [newPin, setNewPin] = useState('1234');
  const [copyButtonsOnCreate, setCopyButtonsOnCreate] = useState(true);
  const [accountMsg, setAccountMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const refreshAccounts = async () => {
    setLoadingAccounts(true);
    const list = await listAccounts();
    setAccounts(list);
    setLoadingAccounts(false);
  };

  useEffect(() => {
    if (isAdminOpen && unlocked && isMasterAccount && activeTab === 'contas') {
      refreshAccounts();
    }
  }, [isAdminOpen, unlocked, isMasterAccount, activeTab]);

  if (!isAdminOpen) return null;

  const getAccountUrl = (slug: string, withAdmin = false) => {
    const origin = window.location.origin;
    if (slug === 'main') return `${origin}/`;
    return `${origin}/?p=${encodeURIComponent(slug)}${withAdmin ? '&editar=1' : ''}`;
  };

  const handleCopyAccountUrl = async (slug: string, withAdmin = false) => {
    const url = getAccountUrl(slug, withAdmin);
    const key = withAdmin ? `${slug}-adm` : slug;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // fallback
    }
  };

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setAccountMsg(null);
    const res = await createAccount(newSlug, newBrandName, newPin, copyButtonsOnCreate);
    if (!res.ok) {
      setAccountMsg({ type: 'err', text: res.error || 'Erro ao criar conta.' });
      return;
    }
    setAccountMsg({
      type: 'ok',
      text: `Conta "${res.slug}" criada! Envie o link e a senha (${newPin || '1234'}) para a pessoa.`,
    });
    setNewSlug('');
    setNewBrandName('');
    setNewPin('1234');
    await refreshAccounts();
  };

  const handleDeleteAccount = async (slug: string) => {
    const res = await deleteAccount(slug);
    if (!res.ok) {
      setAccountMsg({ type: 'err', text: res.error || 'Erro ao excluir conta.' });
      return;
    }
    await refreshAccounts();
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === config.adminPin) {
      setUnlocked(true);
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result !== 'string') return;

      const img = new Image();
      img.onload = () => {
        try {
          const maxSize = 320;
          let width = img.width;
          let height = img.height;
          if (width > height && width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else if (height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
            updateConfig({ photoUrl: dataUrl });
            return;
          }
        } catch {
          // fallback below
        }
        updateConfig({ photoUrl: result });
      };
      img.onerror = () => {
        updateConfig({ photoUrl: result });
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleUpdateButton = (id: string, patch: Partial<ActionButtonConfig>) => {
    const updated = config.buttons.map((b) => (b.id === id ? { ...b, ...patch } : b));
    updateConfig({ buttons: updated });
  };

  const handleAddButton = () => {
    const newBtn: ActionButtonConfig = {
      id: `btn-${Date.now()}`,
      label: 'Novo Botão',
      sublabel: 'Clique aqui',
      url: 'https://',
      bgColor: '#f59e0b',
      bgGradientTo: '#d97706',
      textColor: '#020617',
      icon: 'external',
      enabled: true,
    };
    updateConfig({ buttons: [...config.buttons, newBtn] });
  };

  const handleDeleteButton = (id: string) => {
    updateConfig({ buttons: config.buttons.filter((b) => b.id !== id) });
  };

  const handleExportJson = () => {
    const json = JSON.stringify(config, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'trader-consistente-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(importText);
      if (parsed && typeof parsed === 'object' && parsed.brandName) {
        setFullConfig(parsed);
        setImportMsg('Configuração importada com sucesso!');
        setImportText('');
      } else {
        setImportMsg('JSON inválido. Verifique o conteúdo.');
      }
    } catch {
      setImportMsg('Erro ao ler JSON. Verifique a formatação.');
    }
  };

  const triggerSaved = async () => {
    const ok = await saveNow();
    if (ok) {
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#0B111E] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                Painel de Configuração ADM {!isMasterAccount && <span className="text-amber-400 font-mono text-xs">({accountId})</span>}
              </h3>
              <p className="text-[11px] text-slate-400">
                Altere foto, nome, links, cores e cotações B3 em tempo real
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAdmin}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Fechar painel ADM"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!unlocked ? (
          <form onSubmit={handleUnlock} className="p-6 sm:p-10 flex flex-col items-center justify-center space-y-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white">Acesso Administrativo</h4>
              <p className="text-xs text-slate-400">
                Digite a senha ADM para editar a página
              </p>
            </div>
            <div className="w-full max-w-xs space-y-3">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                placeholder="Digite a senha ADM"
                autoFocus
                className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-center text-white font-mono tracking-widest focus:outline-none focus:border-amber-400"
              />
              {pinError && (
                <p className="text-xs text-rose-400 font-semibold">
                  Senha incorreta. Tente novamente.
                </p>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-sm transition-all"
              >
                Entrar no Painel ADM
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-1.5 px-5 py-3 bg-slate-900/60 border-b border-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab('perfil')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'perfil'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Nome & Foto</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('botoes')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'botoes'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>Botões & Links ({config.buttons.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('aparencia')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'aparencia'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Cores & Fundo B3</span>
              </button>
              {isMasterAccount && (
                <button
                  type="button"
                  onClick={() => setActiveTab('contas')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'contas'
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Contas / Links</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveTab('sistema')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'sistema'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Senha & Backup</span>
              </button>
            </div>

            {/* Scrollable Tab Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {activeTab === 'perfil' && (
                <div className="space-y-5">
                  {/* Photo Upload & Preview */}
                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row items-center gap-5">
                    <div
                      className="w-28 h-28 rounded-full overflow-hidden shrink-0 bg-slate-950"
                      style={{
                        border: `3px solid ${config.photoBorderColor}`,
                        boxShadow: `0 0 24px ${config.photoBorderColor}55`,
                      }}
                    >
                      <img
                        src={config.photoUrl}
                        alt="Prévia da foto"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 w-full space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-all"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Enviar Foto do Dispositivo</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => updateConfig({ photoUrl: '/profile.png' })}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Foto Padrão</span>
                        </button>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                          Ou cole o link (URL) da foto:
                        </label>
                        <input
                          type="text"
                          value={config.photoUrl.startsWith('data:') ? '' : config.photoUrl}
                          onChange={(e) => updateConfig({ photoUrl: e.target.value })}
                          placeholder="https://exemplo.com/minha-foto.jpg"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="text-[11px] font-semibold text-slate-400">
                          Cor da borda da foto:
                        </label>
                        <input
                          type="color"
                          value={config.photoBorderColor}
                          onChange={(e) => updateConfig({ photoBorderColor: e.target.value })}
                          className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                        />
                        <span className="text-xs font-mono text-slate-300">{config.photoBorderColor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Brand Name & Subtitle */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Nome Principal (Título)
                      </label>
                      <input
                        type="text"
                        value={config.brandName}
                        onChange={(e) => updateConfig({ brandName: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white font-bold focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-300 mb-1.5">
                        Subtítulo (Descrição abaixo do nome)
                      </label>
                      <input
                        type="text"
                        value={config.brandSubtitle}
                        onChange={(e) => updateConfig({ brandSubtitle: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'botoes' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400">
                      Edite o nome, subtítulo, link, ícone e cores de cada botão da página.
                    </p>
                    <button
                      type="button"
                      onClick={handleAddButton}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Adicionar Botão</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {config.buttons.map((btn, index) => (
                      <div
                        key={btn.id}
                        className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold text-amber-400">
                            Botão #{index + 1}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleUpdateButton(btn.id, { enabled: !btn.enabled })}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold ${
                                btn.enabled
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-slate-800 text-slate-400 border border-slate-700'
                              }`}
                            >
                              {btn.enabled ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                              <span>{btn.enabled ? 'Visível' : 'Oculto'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteButton(btn.id)}
                              className="p-1.5 rounded-md text-rose-400 hover:bg-rose-500/15 transition-colors"
                              title="Excluir botão"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] text-slate-400 mb-1">Nome do Botão</label>
                            <input
                              type="text"
                              value={btn.label}
                              onChange={(e) => handleUpdateButton(btn.id, { label: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-slate-400 mb-1">Subtítulo (Etiqueta)</label>
                            <input
                              type="text"
                              value={btn.sublabel}
                              onChange={(e) => handleUpdateButton(btn.id, { sublabel: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] text-slate-400 mb-1">Link (URL)</label>
                            <input
                              type="text"
                              value={btn.url}
                              onChange={(e) => handleUpdateButton(btn.id, { url: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-slate-400 mb-1">Ícone</label>
                            <select
                              value={btn.icon}
                              onChange={(e) =>
                                handleUpdateButton(btn.id, { icon: e.target.value as ButtonIconType })
                              }
                              className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
                            >
                              {ICON_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="space-y-2.5 pt-1">
                          <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2">
                              <label className="text-[11px] text-slate-400">Cor 1:</label>
                              <input
                                type="color"
                                value={btn.bgColor}
                                onChange={(e) => handleUpdateButton(btn.id, { bgColor: e.target.value })}
                                className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
                              />
                            </div>
                            <div className="flex items-center gap-2">
                              <label className="text-[11px] text-slate-400">Cor 2 (Gradiente):</label>
                              <input
                                type="color"
                                value={btn.bgGradientTo}
                                onChange={(e) => handleUpdateButton(btn.id, { bgGradientTo: e.target.value })}
                                className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
                              />
                            </div>
                            <div className="flex items-center gap-2">
                              <label className="text-[11px] text-slate-400">Cor do Texto:</label>
                              <input
                                type="color"
                                value={btn.textColor}
                                onChange={(e) => handleUpdateButton(btn.id, { textColor: e.target.value })}
                                className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
                              />
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] text-slate-400 mr-1">Cores rápidas:</span>
                            {[
                              { name: 'Dourado', c1: '#f59e0b', c2: '#d97706', txt: '#020617' },
                              { name: 'Verde', c1: '#10b981', c2: '#16a34a', txt: '#ffffff' },
                              { name: 'Azul', c1: '#229ED9', c2: '#1c84b5', txt: '#ffffff' },
                              { name: 'Roxo', c1: '#7c3aed', c2: '#c026d3', txt: '#ffffff' },
                              { name: 'Vermelho', c1: '#ef4444', c2: '#dc2626', txt: '#ffffff' },
                              { name: 'Escuro', c1: '#1e293b', c2: '#0f172a', txt: '#ffffff' },
                            ].map((preset) => (
                              <button
                                key={preset.name}
                                type="button"
                                onClick={() =>
                                  handleUpdateButton(btn.id, {
                                    bgColor: preset.c1,
                                    bgGradientTo: preset.c2,
                                    textColor: preset.txt,
                                  })
                                }
                                style={{
                                  backgroundImage: `linear-gradient(to right, ${preset.c1}, ${preset.c2})`,
                                  color: preset.txt,
                                }}
                                className="px-2 py-0.5 rounded text-[10px] font-bold hover:scale-105 transition-transform"
                              >
                                {preset.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'aparencia' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Cotações B3 no Fundo</h4>
                        <p className="text-xs text-slate-400">
                          Exibe as cotações passando no fundo e no topo como na B3
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateConfig({ showB3Ticker: !config.showB3Ticker })}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                          config.showB3Ticker
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {config.showB3Ticker ? 'Ativado' : 'Desativado'}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
                        <div>
                          <div className="text-xs font-bold text-white">Cor de Fundo da Página</div>
                          <div className="text-[11px] font-mono text-slate-400">{config.bgColor}</div>
                        </div>
                        <input
                          type="color"
                          value={config.bgColor}
                          onChange={(e) => updateConfig({ bgColor: e.target.value })}
                          className="w-9 h-9 rounded cursor-pointer bg-transparent border-0"
                        />
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
                        <div>
                          <div className="text-xs font-bold text-white">Cor de Destaque</div>
                          <div className="text-[11px] font-mono text-slate-400">{config.accentColor}</div>
                        </div>
                        <input
                          type="color"
                          value={config.accentColor}
                          onChange={(e) => updateConfig({ accentColor: e.target.value })}
                          className="w-9 h-9 rounded cursor-pointer bg-transparent border-0"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'contas' && isMasterAccount && (
                <div className="space-y-5">
                  <form onSubmit={handleCreateAccount} className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
                    <div>
                      <h4 className="text-sm font-bold text-white">Criar Nova Conta / Link Exclusivo</h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Cada conta gera um link próprio (<span className="font-mono text-amber-300">/?p=nome</span>) com painel ADM e senha individuais para outra pessoa customizar os botões, links, foto e cores dela.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Identificador do Link</label>
                        <input
                          type="text"
                          required
                          value={newSlug}
                          onChange={(e) => setNewSlug(e.target.value)}
                          placeholder="ex: joao"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                        />
                        {newSlug && (
                          <span className="text-[10px] text-amber-300 font-mono mt-1 block truncate">
                            /?p={sanitizeSlug(newSlug) || '...'}
                          </span>
                        )}
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Nome na Página</label>
                        <input
                          type="text"
                          required
                          value={newBrandName}
                          onChange={(e) => setNewBrandName(e.target.value)}
                          placeholder="ex: JOÃO TRADER"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Senha ADM da Conta</label>
                        <input
                          type="text"
                          required
                          value={newPin}
                          onChange={(e) => setNewPin(e.target.value)}
                          placeholder="ex: 1234"
                          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={copyButtonsOnCreate}
                          onChange={(e) => setCopyButtonsOnCreate(e.target.checked)}
                          className="rounded border-slate-700 bg-slate-950 text-amber-400"
                        />
                        <span>Copiar meus botões atuais como modelo inicial</span>
                      </label>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Criar Conta</span>
                      </button>
                    </div>

                    {accountMsg && (
                      <p className={`text-xs font-semibold ${accountMsg.type === 'ok' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {accountMsg.text}
                      </p>
                    )}
                  </form>

                  {/* Accounts List */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Contas Cadastradas ({accounts.length})
                      </h4>
                      <button
                        type="button"
                        onClick={refreshAccounts}
                        className="text-xs text-amber-400 hover:underline font-semibold"
                      >
                        {loadingAccounts ? 'Atualizando...' : 'Atualizar lista'}
                      </button>
                    </div>

                    {accounts.map((acc) => {
                      const url = getAccountUrl(acc.id);
                      return (
                        <div
                          key={acc.id}
                          className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-white truncate">{acc.brandName}</span>
                              {acc.id === 'main' ? (
                                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                  PRINCIPAL
                                </span>
                              ) : (
                                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                                  ?p={acc.id}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 truncate">
                              Link: <span className="text-slate-300">{url}</span> · Senha ADM:{' '}
                              <span className="text-amber-300">{acc.adminPin}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleCopyAccountUrl(acc.id, false)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
                            >
                              {copiedId === acc.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                              <span>{copiedId === acc.id ? 'Copiado!' : 'Link Público'}</span>
                            </button>
                            {acc.id !== 'main' && (
                              <button
                                type="button"
                                onClick={() => handleCopyAccountUrl(acc.id, true)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold"
                                title="Link direto para a pessoa abrir o ADM da conta dela"
                              >
                                {copiedId === `${acc.id}-adm` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Lock className="w-3.5 h-3.5" />}
                                <span>{copiedId === `${acc.id}-adm` ? 'Copiado!' : 'Link ADM'}</span>
                              </button>
                            )}
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-semibold"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Abrir</span>
                            </a>
                            {acc.id !== 'main' && (
                              <button
                                type="button"
                                onClick={() => handleDeleteAccount(acc.id)}
                                className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15 transition-colors"
                                title="Excluir conta"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'sistema' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
                    <label className="block text-xs font-bold text-white">
                      Alterar Senha / PIN do Painel ADM
                    </label>
                    <input
                      type="text"
                      value={config.adminPin}
                      onChange={(e) => updateConfig({ adminPin: e.target.value })}
                      className="w-full max-w-xs px-3.5 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm font-mono text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
                    <h4 className="text-xs font-bold text-white">Backup (Exportar / Importar JSON)</h4>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Baixar Configuração (.json)</span>
                      </button>
                      <button
                        type="button"
                        onClick={resetConfig}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Restaurar Padrão</span>
                      </button>
                    </div>
                    <div className="pt-2 space-y-2">
                      <textarea
                        rows={3}
                        value={importText}
                        onChange={(e) => setImportText(e.target.value)}
                        placeholder="Cole aqui o JSON exportado para restaurar em outro dispositivo..."
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-400"
                      />
                      <button
                        type="button"
                        onClick={handleImportJson}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold"
                      >
                        <UploadCloud className="w-3.5 h-3.5" />
                        <span>Importar JSON</span>
                      </button>
                      {importMsg && <p className="text-xs text-amber-300">{importMsg}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-800 bg-slate-950/80 gap-2">
              <div className="text-xs font-semibold flex items-center gap-1.5">
                {storageError ? (
                  <span className="text-rose-400">{storageError}</span>
                ) : isSaving ? (
                  <span className="text-amber-300">Salvando no Supabase...</span>
                ) : savedNotice ? (
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    <span>Salvo no Supabase para todos os dispositivos!</span>
                  </span>
                ) : null}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={triggerSaved}
                  disabled={isSaving}
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-bold text-xs transition-all"
                >
                  {isSaving ? 'Salvando...' : 'Salvar'}
                </button>
                <button
                  type="button"
                  onClick={closeAdmin}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all"
                >
                  Fechar
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
