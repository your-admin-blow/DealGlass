import { Gamepad2, Headphones, Laptop, Smartphone, Tv, Watch } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CategoryIconKey } from '../types/product';

export const CATEGORY_ICONS: Record<CategoryIconKey, LucideIcon> = {
  smartphone: Smartphone,
  laptop: Laptop,
  headphones: Headphones,
  watch: Watch,
  tv: Tv,
  gamepad: Gamepad2,
};
