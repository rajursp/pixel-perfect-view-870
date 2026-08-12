import { useEffect, useRef, useState } from "react";
import { Loader2, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { GOOGLE_MAPS_CONFIG as MAPS_CONFIG } from "@/services/config/googleMaps";
import {
  fetchLocationGeography,
  fetchLocationSuggestions,
} from "@/services/location/placesAutocomplete";
import type { LocationGeography, LocationSuggestion } from "@/services/location/types";

export function LocationAutocompleteInput({
  id,
  value,
  onValueChange,
  onGeographyChange,
  placeholder,
  required,
  className,
  localPool = [],
}: {
  id: string;
  value: string;
  onValueChange: (value: string) => void;
  onGeographyChange: (geo: LocationGeography | null) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
  localPool?: string[];
}) {
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const skipRef = useRef(true);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (skipRef.current) {
      skipRef.current = false;
      return;
    }
    if (value.trim().length < MAPS_CONFIG.minQueryLength) {
      setSuggestions([]);
      setOpen(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    const t = window.setTimeout(async () => {
      const results = await fetchLocationSuggestions(value, {
        localPool,
        signal: controller.signal,
      });
      setSuggestions(results);
      setOpen(results.length > 0);
      setLoading(false);
    }, MAPS_CONFIG.debounceMs);
    return () => {
      window.clearTimeout(t);
      controller.abort();
      setLoading(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const choose = async (s: LocationSuggestion) => {
    skipRef.current = true;
    onValueChange(s.primary || s.description);
    setOpen(false);
    setSuggestions([]);
    const geo = await fetchLocationGeography(s);
    onGeographyChange(geo);
  };

  return (
    <div ref={boxRef} className="relative">
      <Input
        id={id}
        value={value}
        onChange={(e) => {
          onValueChange(e.target.value);
          onGeographyChange(null);
        }}
        onFocus={() => suggestions.length > 0 && setOpen(true)}
        placeholder={placeholder}
        required={required}
        autoComplete="off"
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
        className={className}
      />
      {loading && (
        <Loader2
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted-foreground"
        />
      )}
      {open && suggestions.length > 0 && (
        <ul
          role="listbox"
          className="absolute z-30 mt-1 w-full overflow-hidden rounded-xl border border-border bg-card shadow-raised"
        >
          {suggestions.map((s) => (
            <li key={s.placeId}>
              <button
                type="button"
                role="option"
                aria-selected="false"
                onClick={() => void choose(s)}
                className={cn(
                  "flex w-full items-start gap-2 px-3 py-2.5 text-left text-sm transition-colors",
                  "hover:bg-accent",
                )}
              >
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-host" />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{s.primary}</span>
                  {s.secondary && (
                    <span className="block truncate text-xs text-muted-foreground">
                      {s.secondary}
                    </span>
                  )}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
