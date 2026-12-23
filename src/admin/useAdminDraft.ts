/**
 * Состояние админки: черновик изменений, сохранение в файл, отслеживание
 * несохранённых правок. Изменения применяются через immer-рецепты:
 *   update((d) => { d.info.name = 'Новое имя'; })
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { withLegalDefaults } from '@/services/legal';
import { createNextState } from '@reduxjs/toolkit';
import type { RestaurantConfig } from '@/types/restaurant';
import { loadRestaurant, saveRestaurant } from './api';
import { validateConfig } from './validation';

export type Recipe = (draft: RestaurantConfig) => void;

export function useAdminDraft() {
  const [original, setOriginal] = useState<RestaurantConfig | null>(null);
  const [draft, setDraft] = useState<RestaurantConfig | null>(null);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [issues, setIssues] = useState<string[]>([]);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    loadRestaurant()
      .then((raw) => {
        // Старые файлы могут не содержать новых разделов — дополняем значениями по умолчанию
        const data = withLegalDefaults(raw);
        setOriginal(data);
        setDraft(data);
      })
      .catch((e: Error) => setLoadError(e.message));
  }, []);

  const dirty = useMemo(
    () => Boolean(draft && original && JSON.stringify(draft) !== JSON.stringify(original)),
    [draft, original],
  );

  const update = useCallback((recipe: Recipe) => {
    setDraft((prev) => (prev ? createNextState(prev, recipe) : prev));
    setIssues([]);
  }, []);

  const replace = useCallback((next: RestaurantConfig) => {
    setDraft(next);
    setIssues([]);
  }, []);

  const reset = useCallback(() => {
    setDraft(original);
    setIssues([]);
    setSaveError('');
  }, [original]);

  const save = useCallback(async () => {
    if (!draft || saving) return;
    const problems = validateConfig(draft);
    setIssues(problems);
    if (problems.length > 0) return;
    setSaving(true);
    setSaveError('');
    try {
      const res = await saveRestaurant(draft);
      setOriginal(draft);
      setSavedAt(res.savedAt);
    } catch (e) {
      setSaveError((e as Error).message);
    } finally {
      setSaving(false);
    }
  }, [draft, saving]);

  // Ctrl/Cmd + S — сохранить
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        void save();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [save]);

  // Предупреждение при закрытии вкладки с несохранёнными изменениями
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  return { draft, dirty, loadError, saving, saveError, issues, savedAt, update, replace, reset, save };
}

export type AdminDraft = ReturnType<typeof useAdminDraft>;
