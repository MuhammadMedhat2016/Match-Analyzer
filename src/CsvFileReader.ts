import fs from 'fs';
import { Transformer } from './MatchTransformer.js';

export class CsvFileReader<T> {
  constructor(private fileName: string, private transformer: Transformer<T>) {}
  read(): T[] {
    return fs
      .readFileSync(this.fileName, { encoding: 'utf-8' })
      .split('\n')
      .map((line: string) => line.split(','))
      .map((line: string[]) => this.transformer.transform(line));
  }
}
