export interface MemoryPair {
  id: string
  a: string
  b: string
}

export const memoryPairs: Record<'de' | 'tr', MemoryPair[]> = {
  de: [
    { id: 'bismillah', a: 'Bismillah', b: 'Vor dem Essen' },
    { id: 'hamd', a: 'Alhamdulillah', b: 'Nach dem Essen' },
    { id: 'salam', a: 'As-salamu alaikum', b: 'Friedensgruß' },
    { id: 'sleep', a: 'Rechte Seite', b: 'Beim Schlafen' },
    { id: 'miswak', a: 'Miswak', b: 'Zähne reinigen' },
    { id: 'hand', a: 'Rechte Hand', b: 'Essen und Trinken' },
  ],
  tr: [
    { id: 'bismillah', a: 'Bismillah', b: 'Yemekten önce' },
    { id: 'hamd', a: 'Elhamdülillah', b: 'Yemekten sonra' },
    { id: 'salam', a: 'Esselamü aleyküm', b: 'Selam' },
    { id: 'sleep', a: 'Sağ yan', b: 'Uyurken' },
    { id: 'miswak', a: 'Misvak', b: 'Dişleri temizlemek' },
    { id: 'hand', a: 'Sağ el', b: 'Yemek ve içmek' },
  ],
}
