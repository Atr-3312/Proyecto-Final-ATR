import React, { useEffect, useState } from 'react';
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

function NavButton({ item, isCollapsed, isSelected, nested = false, onNavigate }) {
  const Icono = item.icon;

  return (
    <button
      type="button"
      onClick={() => onNavigate(item.path)}
      aria-label={item.label}
      aria-current={isSelected ? 'page' : undefined}
      className={`group relative flex w-full items-center rounded-xl text-xs font-semibold transition-colors duration-200 ${
        isCollapsed
          ? 'justify-center px-0 py-2.5'
          : nested
            ? 'gap-3 py-2.5 pl-9 pr-3.5'
            : 'gap-3 px-3.5 py-2.5'
      } ${
        isSelected
          ? 'border border-white/20 bg-verde-claro text-verde-oscuro shadow-sm'
          : 'text-white/80 hover:bg-white/10 hover:text-white'
      }`}
    >
      <Icono className="h-4 w-4 shrink-0" aria-hidden="true" />
      {!isCollapsed && <span className="truncate">{item.label}</span>}
      {isCollapsed && (
        <span className="pointer-events-none absolute left-full top-1/2 z-[70] ml-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-verde-oscuro px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-xl ring-1 ring-white/15 transition-opacity duration-150 group-hover:opacity-100">
          {item.label}
        </span>
      )}
    </button>
  );
}

export default function Sidebar({ currentModule }) {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(
    () => localStorage.getItem('atr-sidebar-collapsed') === 'true',
  );
  const flatItems = NAV_ENTRIES.flatMap((entry) =>
    entry.type === 'group' ? entry.items : [entry],
  );
  const activeGroupId = NAV_ENTRIES.find(
    (entry) =>
      entry.type === 'group' && entry.items.some((item) => item.id === currentModule),
  )?.id;

  const [openGroups, setOpenGroups] = useState(() => {
    const guardado = localStorage.getItem('atr-sidebar-groups-v4');

    if (guardado) {
      try {
        return JSON.parse(guardado);
      } catch {
        // Si el valor no es válido, se abre solo el grupo activo.
      }
    }

    return {
      servicios: activeGroupId === 'servicios',
      repuestos: activeGroupId === 'repuestos',
    };
  });

  useEffect(() => {
    if (!activeGroupId) return;

    setOpenGroups((prev) => {
      if (prev[activeGroupId]) return prev;

      const next = { ...prev, [activeGroupId]: true };
      localStorage.setItem('atr-sidebar-groups-v4', JSON.stringify(next));
      return next;
    });
  }, [activeGroupId]);

  const toggleGroup = (groupId) => {
    setOpenGroups((prev) => {
      const next = { ...prev, [groupId]: !prev[groupId] };
      localStorage.setItem('atr-sidebar-groups-v4', JSON.stringify(next));
      return next;
    });
  };

  const toggleCollapsed = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('atr-sidebar-collapsed', String(next));
      return next;
    });
  };

  return (
    <aside
      className={`${
        isCollapsed ? 'w-20 p-3' : 'w-64 p-6'
      } sticky top-0 z-40 hidden h-screen shrink-0 select-none flex-col border-r border-white/10 bg-verde-oscuro text-white transition-[width,padding] duration-200 motion-reduce:transition-none md:flex ${
        isCollapsed ? 'overflow-visible' : 'overflow-hidden'
      }`}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div
          className={`mb-10 flex shrink-0 ${
            isCollapsed
              ? 'flex-col items-center gap-5'
              : 'items-center justify-between'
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
          {isCollapsed ? (
            <div className="space-y-1.5">
              {flatItems.map((item) => (
                <NavButton
                  key={item.id}
                  item={item}
                  isCollapsed
                  isSelected={currentModule === item.id}
                  onNavigate={navigate}
                />
              ))}
            </div>
          ) : null}

          {!isCollapsed && (
            <div className="space-y-1.5">
              {NAV_ENTRIES.map((entry) => {
                if (entry.type === 'item') {
                  return (
                    <NavButton
                      key={entry.id}
                      item={entry}
                      isCollapsed={false}
                      isSelected={currentModule === entry.id}
                      onNavigate={navigate}
                    />
                  );
                }

                const IconoGrupo = entry.icon;
                const abierto = openGroups[entry.id] ?? false;
                const activo = entry.items.some((item) => item.id === currentModule);

                return (
                  <div key={entry.id}>
                    <button
                      type="button"
                      onClick={() => toggleGroup(entry.id)}
                      aria-expanded={abierto}
                      aria-controls={`sidebar-group-${entry.id}`}
                      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors duration-200 ${
                        activo
                          ? 'border border-white/20 bg-verde-claro text-verde-oscuro shadow-sm'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <IconoGrupo className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="min-w-0 flex-1 truncate text-left">
                        {entry.label}
                      </span>
                      <FiChevronDown
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                          activo ? 'text-verde-oscuro' : 'text-white/50'
                        } ${abierto ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`sidebar-group-${entry.id}`}
                      className={abierto ? 'mt-1.5 space-y-1.5' : 'hidden'}
                    >
                      {entry.items.map((item) => (
                        <NavButton
                          key={item.id}
                          item={item}
                          isCollapsed={false}
                          nested
                          isSelected={currentModule === item.id}
                          onNavigate={navigate}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </nav>
      </div>
    </aside>
  );
}
