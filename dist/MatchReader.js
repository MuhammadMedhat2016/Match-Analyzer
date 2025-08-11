import { CsvFileReader } from './CsvFileReader.js';
import { MatchResults } from './MatchResult.js';
import { dateStringToDate } from './utils.js';
export class MatchReader extends CsvFileReader {
    mapRow(row) {
        return [
            dateStringToDate(row[0]),
            row[1] ? row[1] : null,
            row[2] ? row[2] : null,
            row[3] ? parseInt(row[3]) : null,
            row[4] ? parseInt(row[4]) : null,
            row[5],
            row[6] ? row[6] : null,
        ];
    }
}
//# sourceMappingURL=MatchReader.js.map