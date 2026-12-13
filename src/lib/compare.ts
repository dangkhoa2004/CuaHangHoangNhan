import { computed, ref } from 'vue';
import { products } from '../data';

const STORAGE_KEY = 'hoangnhan:compare:v1';
export const MAX_COMPARE_PRODUCTS = 4;
const selectedSlugs = ref<string[]>([]);
const selectedProducts = computed(() => selectedSlugs.value
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is (typeof products)[number] => Boolean(product)));

function persist() {
  if (typeof window === 'undefined') return;
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedSlugs.value)); } catch { /* Storage may be disabled. */ }
}

export function hydrateCompare() {
  if (typeof window === 'undefined') return;
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(saved)) {
      selectedSlugs.value = [...new Set(saved.filter((slug): slug is string =>
        typeof slug === 'string' && products.some((product) => product.slug === slug)))].slice(0, MAX_COMPARE_PRODUCTS);
    }
  } catch { selectedSlugs.value = []; }
}

export function useCompare() {
  const count = computed(() => selectedSlugs.value.length);
  const isSelected = (slug: string) => selectedSlugs.value.includes(slug);
  function toggle(slug: string) {
    if (!products.some((product) => product.slug === slug)) return false;
    if (isSelected(slug)) selectedSlugs.value = selectedSlugs.value.filter((item) => item !== slug);
    else if (selectedSlugs.value.length < MAX_COMPARE_PRODUCTS) selectedSlugs.value = [...selectedSlugs.value, slug];
    else return false;
    persist();
    return true;
  }
  function clear() { selectedSlugs.value = []; persist(); }
  return { selectedProducts, count, isSelected, toggle, clear };
}
