import { NumberOfTeamWinsAnalyzer } from './Analyzer.js';
import { CsvFileReader } from './CsvFileReader.js';
import { MatchTransformer, Match } from './MatchTransformer.js';
import { HtmlOutputChannel } from './OutputChannel.js';
import { Summary } from './Summary.js';

const matchTransformer = MatchTransformer.createMatchTransformer();
const reader = new CsvFileReader<Match>('football.csv', matchTransformer);
const matches = reader.read();

const summary = new Summary(
  matches,
  new NumberOfTeamWinsAnalyzer('Watford'),
  new HtmlOutputChannel('report.html')
);
summary.buildAndReport();
/*
const reader = new MatchReader('football.csv');
await reader.read();

let manUnitedWins = 0;



console.log(`Man United has won ${manUnitedWins}`);
*/
