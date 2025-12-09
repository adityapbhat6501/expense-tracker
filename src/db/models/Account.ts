import { Model } from '@nozbe/watermelondb';
import { date, field, readonly } from '@nozbe/watermelondb/decorators';

export default class Account extends Model {
    static table = 'accounts';

    @field('name') name: string;
    @field('type') type: string;
    @field('currency') currency: string;
    @field('balance') balance: number;
    @field('opening_balance') openingBalance: number;
    @readonly @date('created_at') createdAt: number;
    @readonly @date('updated_at') updatedAt: number;
}
