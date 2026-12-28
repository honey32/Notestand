import { Tune } from '../_models';
import { DAO } from '../_dao';

function pipe(s: string, fns: ((s: string) => string)[]) {
  let current = s;
  for (const fn of fns) {
    current = fn(current);
  }
  return current;
}

export class IndexedTunes implements Iterable<[string, Tune[]]> {
  static Nullish() {
    return new NullAlbumTunes();
  }

  indices: string[];
  get isEmpty(): boolean {
    return false;
  }

  #tunesIndexed: Map<string, Tune[]>;

  constructor(tunesIndexed: Map<string, Tune[]>) {
    this.#tunesIndexed = tunesIndexed;
    this.indices = Array.from(this.#tunesIndexed.keys());
  }

  *[Symbol.iterator]() {
    yield* this.#tunesIndexed;
  }

  *getTunesSorted() {
    for (const tunes of this.#tunesIndexed.values()) {
      yield* tunes;
    }
  }
}

class NullAlbumTunes extends IndexedTunes {
  constructor() {
    super(new Map());
  }
  get isEmpty() {
    return true;
  }

  *[Symbol.iterator]() {}

  *getTunesSorted() {}
}

export class KanjiHint {
  #cache = new Map<string, string>();
  #transformTable: ((s: string) => string)[];

  constructor(transformTable: ((s: string) => string)[]) {
    this.#transformTable = transformTable;
  }

  #transform(s: string) {
    const cached = this.#cache.get(s);

    if (cached !== undefined) {
      return cached;
    }

    const result = pipe(s, this.#transformTable);
    this.#cache.set(s, result);
    return result;
  }

  #getIndexName(tune: Tune): string {
    return pipe(tune.name, [
      (name) =>
        name.replace(/[ァ-ン]/g, (s) =>
          String.fromCharCode(s.charCodeAt(0) - 0x60)
        ),
      (name) => this.#transform(name),
    ]);
  }

  #getSectionIndex(tune: Tune): string {
    const name = this.#getIndexName(tune);

    if (/^[ぁ-お]/.test(name)) return 'あ';
    if (/^[か-ご]/.test(name)) return 'か';
    if (/^[さ-ぞ]/.test(name)) return 'さ';
    if (/^[た-ど]/.test(name)) return 'た';
    if (/^[な-の]/.test(name)) return 'な';
    if (/^[は-ぽ]/.test(name)) return 'は';
    if (/^[ま-も]/.test(name)) return 'ま';
    if (/^[ゃ-よ]/.test(name)) return 'や';
    if (/^[ら-ろ]/.test(name)) return 'ら';
    if (/^[ゎ-ん]/.test(name)) return 'わ';
    if (name === 'ゔ') return 'ゔ';

    return name.charAt(0);
  }

  indexTunes(tunes: Tune[]): IndexedTunes {
    const mapping = new Map<string, string>();
    for (const t of tunes) {
      mapping.set(t.id, this.#getSectionIndex(t));
    }
    tunes.sort((a, b) =>
      this.#transform(a.name).localeCompare(this.#transform(b.name))
    );
    const grouped = new Map<string, Tune[]>();
    for (const t of tunes) {
      const i = mapping.get(t.id);
      if (i === undefined) continue;
      const section = grouped.get(i);
      if (section === undefined) {
        grouped.set(i, [t]);
      } else {
        section.push(t);
      }
    }
    return new IndexedTunes(grouped);
  }
}

function* parseKanjiHintText(lines: string) {
  for (const line of lines.split(/\r\n|\n|\r/)) {
    try {
      const [_, key, value] = /^([^:]+):\s*(.+)$/.exec(line);
      const regexp = RegExp(key);
      yield (s: string) => (regexp.test(s) ? s.replace(regexp, value) : s);
    } catch {}
  }
}

export async function getAlbumKanjiHint(albumId: string): Promise<KanjiHint> {
  const content = await DAO.getKanjiHintNotation(albumId).catch(() => null);
  return new KanjiHint(content ? Array.from(parseKanjiHintText(content)) : []);
}
