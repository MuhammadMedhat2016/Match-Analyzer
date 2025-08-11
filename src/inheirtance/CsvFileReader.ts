import fs from 'fs/promises';

export abstract class CsvFileReader<T> {
  data: T[] = [];
  constructor(public filename: string) {}
  abstract mapRow(row: string[]): T;
  async read(): Promise<void> {
    const rowData = await fs.readFile(this.filename, { encoding: 'utf-8' });
    this.data = rowData
      .split('\n')
      .map((line: string) => line.split(','))
      .map(this.mapRow);
  }
}
