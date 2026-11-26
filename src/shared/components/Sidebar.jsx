import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiKey,
  FiPackage,
  FiUsers,
  FiLayers,
} from 'react-icons/fi';
import { BiHardHat, BiBuildings } from 'react-icons/bi';
import {
  MdOutlineSell,
  MdOutlineDashboard,
  MdContentPaste,
  MdOutlineHomeRepairService,
  MdOutlineCategory,
} from 'react-icons/md';
import { AiTwotoneContainer } from 'react-icons/ai';
import { HiOutlineReceiptRefund } from 'react-icons/hi2';
import { IoCalendarNumberOutline } from 'react-icons/io5';

import logoImg from '../assets/logo.jpeg';

const NAV_ENTRIES = [
  { type: 'item', id: 'dashboard', label: 'Panel', icon: MdOutlineDashboard, path: '/dashboard' },
  { type: 'item', id: 'roles', label: 'Roles', icon: FiKey, path: '/roles' },
  { type: 'item', id: 'users', label: 'Usuarios', icon: FiUsers, path: '/usuarios' },
  { type: 'item', id: 'empleados', label: 'Empleados', icon: BiHardHat, path: '/empleados' },
  { type: 'item', id: 'clientes', label: 'Clientes', icon: BiBuildings, path: '/clientes' },
  {
    type: 'group',
    id: 'servicios',
    label: 'Servicios',
    icon: MdOutlineHomeRepairService,
    items: [
      {
        id: 'Servicios',
        label: 'Servicios',
        icon: MdOutlineHomeRepairService,
        path: '/Servicios',
      },
      {
        id: 'Categoria_Servicios',
        label: 'Categoría de servicios',
        icon: MdOutlineCategory,
        path: '/cate_Servicios',
      },
    ],
  },
  { type: 'item', id: 'ventas', label: 'Ventas', icon: MdOutlineSell, path: '/ventas' },
  { type: 'item', id: 'entradas', label: 'Entradas', icon: MdContentPaste, path: '/entradas' },
  { type: 'item', id: 'agenda', label: 'Agenda', icon: IoCalendarNumberOutline, path: '/agenda' },
  {
    type: 'group',
    id: 'repuestos',
    label: 'Repuestos',
    icon: FiPackage,
    items: [
      { id: 'repuestos', label: 'Repuestos', icon: FiPackage, path: '/repuestos' },
      {
        id: 'Categoria_Repuestos',
        label: 'Categoría de repuestos',
        icon: FiLayers,
        path: '/cate_respuestos',
      },
    ],
  },
  {
    type: 'item',
    id: 'hojaVida',
    label: 'Hoja de vida',
    icon: AiTwotoneContainer,
    path: '/hojaVida',
  },
  {
    type: 'item',
    id: 'garantias',
    label: 'Garantías',
    icon: HiOutlineReceiptRefund,
    path: '/garantias',
  },
];

function SidebarTooltip({ label }) {
  return (
    <span className="pointer-events-none absolute left-full top-1/2 z-[70] ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-verde-oscuro px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-xl ring-1 ring-white/15 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
      {label}
    </span>
  );
}

function NavButton({ item, isCollapsed, isSelected, nested = false, onNavigate }) {
  const Icono = item.icon;

  return (
    <button
      type="button"
      onClick={() => onNavigate(item.path)}
      aria-label={item.label}
      aria-current={isSelected ? 'page' : undefined}
      className={`group relative flex w-full items-center gap-3 rounded-xl text-xs font-semibold transition-colors duration-200 ${
        nested ? 'py-2 pl-3 pr-3' : 'py-2.5 pl-4 pr-3'
      } ${
        isSelected
          ? 'bg-verde-claro text-verde-oscuro shadow-sm ring-1 ring-white/20'
          : 'text-white/80 hover:bg-white/10 hover:text-white'
      }`}
    >
      <span className="flex w-6 shrink-0 items-center justify-center" aria-hidden="true">
        <Icono className="h-4 w-4" />
      </span>
      {!isCollapsed && <span className="truncate">{item.label}</span>}
      {isCollapsed && <SidebarTooltip label={item.label} />}
    </button>
  );
}

function NavGroup({ entry, isCollapsed, currentModule, onNavigate }) {
  const IconoGrupo = entry.icon;
  const [abierto, setAbierto] = useState(false);
  const [panelPosition, setPanelPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const activo = entry.items.some((item) => item.id === currentModule);

  const actualizarPosicion = useCallback(() => {
    const button = buttonRef.current;

    if (!button) return;

    const rect = button.getBoundingClientRect();
    const panelHeight = panelRef.current?.offsetHeight ?? 132;
    const panelWidth = panelRef.current?.offsetWidth ?? 224;

    setPanelPosition({
      top: Math.max(12, Math.min(rect.top, window.innerHeight - panelHeight - 12)),
      left: Math.min(rect.right + 8, window.innerWidth - panelWidth - 12),
    });
  }, []);

  useLayoutEffect(() => {
    if (abierto) actualizarPosicion();
  }, [abierto, isCollapsed, actualizarPosicion]);

  useEffect(() => {
    if (!abierto) return;

    panelRef.current?.querySelector('button')?.focus({ preventScroll: true });
  }, [abierto]);

  useEffect(() => {
    setAbierto(false);
  }, [currentModule, isCollapsed]);

  useEffect(() => {
    if (!abierto) return undefined;

    const cerrarSiEsFuera = (event) => {
      if (buttonRef.current?.contains(event.target)) return;
      if (panelRef.current?.contains(event.target)) return;
      setAbierto(false);
    };

    const cerrarConEscape = (event) => {
      if (event.key !== 'Escape') return;
      setAbierto(false);
      buttonRef.current?.focus();
    };

    document.addEventListener('pointerdown', cerrarSiEsFuera);
    document.addEventListener('keydown', cerrarConEscape);
    window.addEventListener('resize', actualizarPosicion);
    window.addEventListener('scroll', actualizarPosicion, true);

    return () => {
      document.removeEventListener('pointerdown', cerrarSiEsFuera);
      document.removeEventListener('keydown', cerrarConEscape);
      window.removeEventListener('resize', actualizarPosicion);
      window.removeEventListener('scroll', actualizarPosicion, true);
    };
  }, [abierto, actualizarPosicion]);

  const irA = (path) => {
    setAbierto(false);
    onNavigate(path);
  };

  const manejarTecladoPanel = (event) => {
    const items = Array.from(panelRef.current?.querySelectorAll('button') ?? []);
    const indice = items.indexOf(document.activeElement);

    if (indice === -1) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const siguiente =
        event.key === 'ArrowDown'
          ? (indice + 1) % items.length
          : (indice - 1 + items.length) % items.length;
      items[siguiente]?.focus();
      return;
    }

    const estaEnElBorde = event.shiftKey ? indice === 0 : indice === items.length - 1;

    if (event.key === 'Tab' && estaEnElBorde) {
      event.preventDefault();
      setAbierto(false);
      buttonRef.current?.focus();
    }
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          if (abierto) {
            setAbierto(false);
            return;
          }

          actualizarPosicion();
          setAbierto(true);
        }}
        aria-label={entry.label}
        aria-expanded={abierto}
        aria-controls={`sidebar-group-${entry.id}`}
        className={`group relative flex w-full items-center gap-3 rounded-xl py-2.5 pl-4 pr-3 text-xs font-semibold transition-colors duration-200 ${
          activo
            ? 'bg-verde-claro text-verde-oscuro shadow-sm ring-1 ring-white/20'
            : 'text-white/80 hover:bg-white/10 hover:text-white'
        }`}
      >
        <span className="flex w-6 shrink-0 items-center justify-center" aria-hidden="true">
          <IconoGrupo className="h-4 w-4" />
        </span>
        {!isCollapsed && (
          <span className="min-w-0 flex-1 truncate text-left">{entry.label}</span>
        )}
        {!isCollapsed && (
          <FiChevronDown
            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
              activo ? 'text-verde-oscuro' : 'text-white/50'
            } ${abierto ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        )}
        {isCollapsed && !abierto && <SidebarTooltip label={entry.label} />}
      </button>

      {abierto &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={panelRef}
            id={`sidebar-group-${entry.id}`}
            style={{ top: panelPosition.top, left: panelPosition.left }}
            onKeyDown={manejarTecladoPanel}
            className="fixed z-[70] w-60 overflow-hidden rounded-xl border border-white/15 bg-verde-oscuro p-1.5 text-white shadow-2xl ring-1 ring-black/10"
          >
            <p className="px-3 pb-1.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
              {entry.label}
            </p>
            <div className="space-y-1">
              {entry.items.map((item) => (
                <NavButton
                  key={item.id}
                  item={item}
                  isCollapsed={false}
                  nested
                  isSelected={currentModule === item.id}
                  onNavigate={irA}
                />
              ))}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

export default function Sidebar({ currentModule }) {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(
    () => localStorage.getItem('atr-sidebar-collapsed') === 'true',
  );

  const toggleCollapsed = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('atr-sidebar-collapsed', String(next));
      return next;
    });
  };

  return (
    <aside
      className={`sticky top-0 z-40 hidden h-screen shrink-0 select-none flex-col border-r border-white/10 bg-verde-oscuro text-white transition-[width] duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none md:flex ${
        isCollapsed ? 'w-20 overflow-visible' : 'w-64 overflow-hidden'
      }`}
    >
      <div className="flex min-h-0 flex-1 flex-col p-3">
        <div
          className={`mb-10 flex h-8 shrink-0 items-center ${
            isCollapsed ? 'pl-3' : 'justify-between'
          }`}
        >
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white p-0.5 ring-1 ring-verde-oscuro/10">
                <img
                  src={logoImg}
                  alt="Logo ATR"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg font-extrabold leading-none tracking-tight text-white">
                  ATR
                </h1>
                <p className="mt-1 text-[10px] font-semibold tracking-wide text-white/60">
                  Control industrial
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={toggleCollapsed}
            aria-label={isCollapsed ? 'Expandir menú lateral' : 'Contraer menú lateral'}
            aria-expanded={!isCollapsed}
            aria-controls="sidebar-navigation"
            title={isCollapsed ? 'Expandir menú' : 'Contraer menú'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/60"
          >
            {isCollapsed ? (
              <FiChevronRight aria-hidden="true" />
            ) : (
              <FiChevronLeft aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          id="sidebar-navigation"
          aria-label="Navegación principal"
          className={`min-h-0 flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isCollapsed
              ? 'space-y-1.5 overflow-visible'
              : 'space-y-1.5 overflow-y-auto overscroll-contain'
          }`}
        >
          <div className="space-y-1.5">
            {NAV_ENTRIES.map((entry) =>
              entry.type === 'item' ? (
                <NavButton
                  key={entry.id}
                  item={entry}
                  isCollapsed={isCollapsed}
                  isSelected={currentModule === entry.id}
                  onNavigate={navigate}
                />
              ) : (
                <NavGroup
                  key={entry.id}
                  entry={entry}
                  isCollapsed={isCollapsed}
                  currentModule={currentModule}
                  onNavigate={navigate}
                />
              ),
            )}
          </div>
        </nav>
      </div>
    </aside>
  );
}
