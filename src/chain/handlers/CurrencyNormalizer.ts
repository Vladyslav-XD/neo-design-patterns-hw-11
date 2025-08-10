import { AbstractHandler } from '../AbstractHandler';

export class CurrencyNormalizer extends AbstractHandler {
    protected process(record: any): any {
        if (!record.currency || typeof record.currency !== 'string') {
            throw new Error('Invalid or missing currency');
        }
        return { ...record, currency: record.currency.toUpperCase() };
    }
}
