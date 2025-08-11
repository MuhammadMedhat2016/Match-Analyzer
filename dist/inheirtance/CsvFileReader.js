import fs from 'fs/promises';
export class CsvFileReader {
    filename;
    data = [];
    constructor(filename) {
        this.filename = filename;
    }
    async read() {
        const rowData = await fs.readFile(this.filename, { encoding: 'utf-8' });
        this.data = rowData
            .split('\n')
            .map((line) => line.split(','))
            .map(this.mapRow);
    }
}
//# sourceMappingURL=CsvFileReader.js.map