import { OutputChannel } from './OutputChannel.js';
import { Analyzer } from './Analyzer.js';
import { Match } from './MatchTransformer.js';
export class Summary {
  constructor(
    private matches: Match[],
    private analyzer: Analyzer,
    private outputChannel: OutputChannel
  ) {}

  buildAndReport(): void {
    const output = this.analyzer.run(this.matches);
    this.outputChannel.print(output);
  }
}
