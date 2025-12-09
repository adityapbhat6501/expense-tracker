import { Model } from '@nozbe/watermelondb';
import { date, field, relation } from '@nozbe/watermelondb/decorators';

export default class Budget extends Model {
    static table = 'budgets';

    @field('amount') amount: number;
    @field('period_type') periodType: string;
    @date('start_date') startDate: number;
    @field('alert_threshold') alertThreshold: number;

    @relation('categories', 'category_id') category: any;
}
