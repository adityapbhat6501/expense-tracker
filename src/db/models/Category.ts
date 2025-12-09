import { Model } from '@nozbe/watermelondb';
import { children, field } from '@nozbe/watermelondb/decorators';

export default class Category extends Model {
    static table = 'categories';

    @field('name') name: string;
    @field('icon') icon: string;
    @field('color') color: string;
    @field('parent_id') parentId: string;
    @field('is_system') isSystem: boolean;

    @children('transactions') transactions: any;
}
