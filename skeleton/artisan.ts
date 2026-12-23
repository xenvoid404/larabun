import { Builder } from 'larabun/svelte';

const [command] = process.argv.slice(2);
if (command !== 'build') {
  console.log('Gunakan: bun artisan.ts build');
  process.exit(1);
}
console.log('Built', await new Builder(process.cwd()).build());
