import { dateStringToDate } from './utils.js';
export class MatchTransformer {
    transformers;
    constructor(transformers) {
        this.transformers = transformers;
    }
    static createMatchTransformer() {
        return new MatchTransformer([
            (data) => {
                return dateStringToDate(data);
            },
            (data) => {
                return data;
            },
            (data) => {
                return data;
            },
            (data) => {
                return parseInt(data);
            },
            (data) => {
                return parseInt(data);
            },
            (data) => {
                return data;
            },
            (data) => {
                return data;
            },
        ]);
    }
    transform(line) {
        return [
            this.transformers[0](line[0]),
            this.transformers[1](line[1]),
            this.transformers[2](line[2]),
            this.transformers[3](line[3]),
            this.transformers[4](line[4]),
            this.transformers[5](line[5]),
            this.transformers[6](line[6]),
        ];
    }
}
//# sourceMappingURL=MatchTransformer.js.map