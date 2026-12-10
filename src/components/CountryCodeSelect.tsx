'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { COUNTRY_CODES, type CountryCode } from '@/lib/validation';

interface CountryCodeSelectProps {
  value: CountryCode;
  onChange: (code: CountryCode) => void;
  onFocus: () => void;
}

function CountryFlags({ flags }: { flags: readonly string[] }) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-1">
      {flags.map((flag) => (
        <Image
          key={flag}
          src={`/assets/flags/${flag}.png`}
          alt=""
          width={20}
          height={14}
          loading="eager"
          unoptimized
          className="h-auto w-5 rounded-sm ring-1 ring-black/10"
        />
      ))}
    </span>
  );
}

export function CountryCodeSelect({ value, onChange, onFocus }: CountryCodeSelectProps) {
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedIndex = COUNTRY_CODES.findIndex(({ code }) => code === value);
  const selected = COUNTRY_CODES[selectedIndex];

  const openList = () => {
    setActiveIndex(selectedIndex);
    setOpen(true);
  };

  const closeList = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const choose = (code: CountryCode) => {
    onChange(code);
    closeList();
  };

  useEffect(() => {
    if (open) list.current?.querySelectorAll<HTMLLIElement>('[role="option"]')[activeIndex]?.focus();
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) return;

    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };

    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open]);

  return (
    <div
      ref={root}
      className="relative w-28 shrink-0 sm:w-[126px]"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-label={`Country dialling code, ${selected.name} (${selected.code})`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        tabIndex={open ? -1 : 0}
        onFocus={onFocus}
        onClick={open ? closeList : openList}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            openList();
          }
        }}
        className="flex min-h-11 w-full items-center justify-between gap-1 rounded-xl border border-brand-border bg-brand-mist/60 px-2.5 py-2.5 text-base font-medium text-brand-obsidian transition focus:outline-none focus:ring-2 focus:ring-brand-teal sm:text-sm"
      >
        <CountryFlags flags={selected.flags} />
        <span>{selected.code}</span>
        <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
      </button>

      {open && (
        <ul
          id={listId}
          ref={list}
          role="listbox"
          aria-label="Country dialling code"
          className="absolute left-0 top-full z-10 mt-1 max-h-64 w-max min-w-52 overflow-y-auto overscroll-contain rounded-xl border border-brand-border bg-white p-1 shadow-lg"
          onKeyDown={(event) => {
            switch (event.key) {
              case 'ArrowDown':
                setActiveIndex(Math.min(activeIndex + 1, COUNTRY_CODES.length - 1));
                break;
              case 'ArrowUp':
                setActiveIndex(Math.max(activeIndex - 1, 0));
                break;
              case 'Home':
                setActiveIndex(0);
                break;
              case 'End':
                setActiveIndex(COUNTRY_CODES.length - 1);
                break;
              case 'Escape':
                closeList();
                break;
              case 'Enter':
              case ' ':
                choose(COUNTRY_CODES[activeIndex].code);
                break;
              default:
                return;
            }
            event.preventDefault();
          }}
        >
          {COUNTRY_CODES.map((country, index) => (
            <li
              key={country.code}
              role="option"
              aria-selected={country.code === value}
              tabIndex={index === activeIndex ? 0 : -1}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(country.code)}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-brand-obsidian outline-none hover:bg-brand-mist focus:bg-brand-mint"
            >
              <CountryFlags flags={country.flags} />
              <span>{country.name} ({country.code})</span>
              {country.code === value && <Check aria-hidden="true" className="ml-auto h-4 w-4 text-brand-teal" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
