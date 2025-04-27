
export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

export const sortData = <T>(data: T[], config: SortConfig) => {
  return [...data].sort((a: any, b: any) => {
    if (a[config.key] < b[config.key]) return config.direction === 'asc' ? -1 : 1;
    if (a[config.key] > b[config.key]) return config.direction === 'asc' ? 1 : -1;
    return 0;
  });
};
