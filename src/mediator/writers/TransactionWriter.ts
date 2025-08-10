import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export class TransactionWriter {
  private lines: string[] = ['timestamp,amount,currency'];

  write(record: any) {
    const { timestamp, amount, currency } = record;
    this.lines.push(`${timestamp},${amount},${currency}`);
  }

  async finalize() {
    const outputDir = path.join(__dirname, '../../output'); 
    await mkdir(outputDir, { recursive: true });

    const filePath = path.join(outputDir, 'transactions.csv');
    await writeFile(filePath, this.lines.join('\n'), 'utf-8');
  }
}
