import fs from 'fs';
export class CsvFileReader {
    fileName;
    transformer;
    constructor(fileName, transformer) {
        this.fileName = fileName;
        this.transformer = transformer;
    }
    read() {
        return fs
            .readFileSync(this.fileName, { encoding: 'utf-8' })
            .split('\n')
            .map((line) => line.split(','))
            .map((line) => this.transformer.transform(line));
    }
}
//# sourceMappingURL=CsvFileReader.js.map