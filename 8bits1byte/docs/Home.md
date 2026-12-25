---
slug: /
---

import DocCardList from '@theme/DocCardList';
import {useDocsSidebar} from '@docusaurus/plugin-content-docs/client';

export function Categories() {
  const items = useDocsSidebar().items.filter(i => i.type === 'category');
  return <DocCardList items={items} />;
}

# Home

Example code, wiring diagrams, and more for embedded projects.

<Categories />




