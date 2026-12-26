import { useLocation } from 'react-router';

/** @public */
export function useQueryParam(): [Map<string, string>, Error] {
  const { search } = useLocation();
  try {
    const q = new Map(
      search
        .substring(1)
        .split('&')
        .map((_) => _.split('=') as [string, string])
    );
    return [q, null];
  } catch {
    return [null, new Error('Invalid query parameter: ' + search)];
  }
}

/** @public */
export function useCurrentAlbumId(): string | undefined {
  const [q] = useQueryParam();
  return q.get('album');
}

/** @public */
export function useCurrentScoreId(): string | undefined {
  const [q] = useQueryParam();
  return q.get('score');
}
