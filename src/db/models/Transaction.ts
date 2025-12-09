import { Model } from '@nozbe/watermelondb';
import { date, field, readonly, relation } from '@nozbe/watermelondb/decorators';

export default class Transaction extends Model {
    static table = 'transactions';

    @field('amount') amount: number;
    @field('currency') currency: string;
    @date('date') date: number;
    @field('merchant') merchant: string;
    @field('notes') notes: string;
    @field('is_recurring') isRecurring: boolean;

    @relation('accounts', 'account_id') account: any; // Type will be Account
    @relation('categories', 'category_id') category: any; // Type will be Category

    @readonly @date('created_at') createdAt: number;
    @readonly @date('updated_at') updatedAt: number;
}
