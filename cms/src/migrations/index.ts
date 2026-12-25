import * as migration_20261223_083824_initial from './20261223_083824_initial';
import * as migration_20261223_100711_page_content from './20261223_100711_page_content';

export const migrations = [
  {
    up: migration_20261223_083824_initial.up,
    down: migration_20261223_083824_initial.down,
    name: '20261223_083824_initial',
  },
  {
    up: migration_20261223_100711_page_content.up,
    down: migration_20261223_100711_page_content.down,
    name: '20261223_100711_page_content'
  },
];
