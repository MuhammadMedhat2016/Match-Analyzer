import { MatchResults } from './MatchResult.js';
export class NumberOfTeamWinsAnalyzer {
    teamName;
    constructor(teamName) {
        this.teamName = teamName;
    }
    run(data) {
        let wins = 0;
        for (let match of data) {
            if ((match[1] === this.teamName && match[5] === MatchResults.HomeWin) ||
                (match[2] === this.teamName && match[5] === MatchResults.AwayWin)) {
                wins++;
            }
        }
        return `Number of ${this.teamName} Wins is ${wins}`;
    }
}
//# sourceMappingURL=Analyzer.js.map