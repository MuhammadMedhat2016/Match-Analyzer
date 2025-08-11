import { MatchResults } from './MatchResult.js';
import { dateStringToDate } from './utils.js';

export type Match = [Date, string, string, number, number, string, string];
type MatchTransformers = [
  (data: string) => Date,
  (data: string) => string,
  (data: string) => string,
  (data: string) => number,
  (data: string) => number,
  (data: string) => string,
  (data: string) => string
];

export interface Transformer<T> {
  transform(line: string[]): T;
}

export class MatchTransformer implements Transformer<Match> {
  constructor(public transformers: MatchTransformers) {}
  static createMatchTransformer(): MatchTransformer {
    return new MatchTransformer([
      (data: string) => {
        return dateStringToDate(data);
      },
      (data: string) => {
        return data;
      },
      (data: string) => {
        return data;
      },
      (data: string) => {
        return parseInt(data);
      },
      (data: string) => {
        return parseInt(data);
      },
      (data: string) => {
        return data as MatchResults;
      },
      (data: string) => {
        return data;
      },
    ]);
  }
  transform(line: string[]): Match {
    return [
      this.transformers[0](line[0]!),
      this.transformers[1](line[1]!),
      this.transformers[2](line[2]!),
      this.transformers[3](line[3]!),
      this.transformers[4](line[4]!),
      this.transformers[5](line[5]!),
      this.transformers[6](line[6]!),
    ];
  }
}
