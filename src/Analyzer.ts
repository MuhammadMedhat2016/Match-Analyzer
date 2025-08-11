import { MatchResults } from './MatchResult.js';
import { Match } from './MatchTransformer.js';

export interface Analyzer {
  run(data: Match[]): string;
}

export class NumberOfTeamWinsAnalyzer implements Analyzer {
  constructor(private teamName: string) {}
  run(data: Match[]): string {
    let wins = 0;
    for (let match of data) {
      if (
        (match[1] === this.teamName && match[5] === MatchResults.HomeWin) ||
        (match[2] === this.teamName && match[5] === MatchResults.AwayWin)
      ) {
        wins++;
      }
    }
    return `Number of ${this.teamName} Wins is ${wins}`;
  }
}
