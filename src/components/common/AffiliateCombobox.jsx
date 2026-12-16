import { useState, useRef, useEffect } from 'react';
import { IconChevronDown } from '../icons/Icons';

function getDisplayText(affiliate) {
  let text = affiliate.name;
  if (affiliate.shop_name) text += ` — ${affiliate.shop_name}`;
  text += ` (${affiliate.type})`;
  return text;
}

export default function AffiliateCombobox({
  affiliates,
  value,
  onChange,
  placeholder = 'Search affiliates...',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const wrapperRef = useRef(null);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const selectedAffiliate = affiliates.find((a) => a.name === value);
  const inputValue = isOpen
    ? searchTerm
    : selectedAffiliate
      ? getDisplayText(selectedAffiliate)
      : value || '';

  const filtered = affiliates.filter((a) => {
    const q = searchTerm.toLowerCase();
    return (
      a.name.toLowerCase().includes(q) ||
      (a.shop_name || '').toLowerCase().includes(q) ||
      (a.type || '').toLowerCase().includes(q) ||
      (a.service || '').toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (listRef.current && highlightIdx >= 0) {
      const item = listRef.current.children[highlightIdx];
      if (item) item.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightIdx]);

  const handleSelect = (affiliate) => {
    onChange(affiliate.name);
    setSearchTerm('');
    setIsOpen(false);
    setHighlightIdx(-1);
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    setIsOpen(true);
    setHighlightIdx(-1);
    if (value) onChange('');
  };

  const handleFocus = () => {
    setSearchTerm(selectedAffiliate ? selectedAffiliate.name : value || '');
    setIsOpen(true);
    if (inputRef.current) inputRef.current.select();
  };

  const handleKeyDown = (e) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        setIsOpen(true);
        e.preventDefault();
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIdx((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightIdx >= 0 && filtered[highlightIdx]) {
        handleSelect(filtered[highlightIdx]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  return (
    <div ref={wrapperRef} style={{ position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          style={{
            width: '100%',
            padding: '0.6rem 2rem 0.6rem 0.75rem',
            border: 'var(--flat-border)',
            borderRadius: '8px',
            fontSize: '0.85rem',
            background: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            outline: 'none',
            transition: 'border-color 0.2s',
            borderColor: isOpen ? 'var(--accent-primary)' : undefined,
          }}
        />
        <IconChevronDown
          size={14}
          rotated={isOpen}
          style={{
            position: 'absolute',
            right: 8,
            top: '50%',
            transform: `translateY(-50%) rotate(${isOpen ? 180 : 0}deg)`,
            color: 'var(--text-muted)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {isOpen && (
        <div
          ref={listRef}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            marginTop: 4,
            background: 'var(--bg-secondary, #fff)',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            boxShadow: '0 10px 25px -5px rgba(0,0,0,0.12)',
            maxHeight: '220px',
            overflowY: 'auto',
            zIndex: 1000,
            scrollbarWidth: 'thin',
          }}
        >
          {filtered.length === 0 ? (
            <div style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', fontSize: '0.82rem', textAlign: 'center' }}>
              No affiliates found
            </div>
          ) : (
            filtered.map((a, idx) => (
              <div
                key={a.id}
                onClick={() => handleSelect(a)}
                onMouseEnter={() => setHighlightIdx(idx)}
                style={{
                  padding: '0.5rem 0.75rem',
                  cursor: 'pointer',
                  background:
                    highlightIdx === idx
                      ? 'var(--accent-light, rgba(62,196,154,0.08))'
                      : a.name === value
                        ? 'rgba(62,196,154,0.05)'
                        : 'transparent',
                  borderLeft: a.name === value ? '3px solid var(--accent-primary)' : '3px solid transparent',
                  transition: 'background 0.15s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.84rem', color: 'var(--text-primary)' }}>{a.name}</span>
                  <span
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      padding: '1px 6px',
                      borderRadius: '4px',
                      background: a.type === 'Owner' ? 'rgba(62,196,154,0.12)' : 'rgba(224,125,82,0.12)',
                      color: a.type === 'Owner' ? 'var(--accent-primary)' : 'var(--color-payment)',
                    }}
                  >
                    {a.type}
                  </span>
                </div>
                {a.shop_name && (
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '1px' }}>
                    {a.shop_name}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
