import { type Key, type ReactNode, useEffect, useState } from 'react';

type Props<T> = {
  name: string;
  emptyText: string;
  load: () => Promise<T[]>;
  itemKey: (item: T) => Key;
  renderItem: (item: T) => ReactNode;
};

// `load` must be a stable (module-level) function, otherwise every render refetches.
export function ResourceList<T>({ name, emptyText, load, itemKey, renderItem }: Props<T>) {
  const [items, setItems] = useState<T[]>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    let active = true;
    setItems(undefined);
    setError(undefined);
    load()
      .then((result) => { if (active) setItems(result); })
      .catch((reason: Error) => { if (active) setError(reason.message); });
    return () => { active = false; };
  }, [load]);

  if (error !== undefined) return <p role="alert" className="alert alert-danger">Unable to load {name}. {error}</p>;
  if (!items) return <p role="status">Loading {name}…</p>;
  if (items.length === 0) return <p role="status">{emptyText}</p>;
  return <ul className="list-group" aria-label={name}>{items.map((item) => <li key={itemKey(item)} className="list-group-item">{renderItem(item)}</li>)}</ul>;
}
