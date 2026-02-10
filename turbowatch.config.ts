import { defineConfig } from 'turbowatch';

export default defineConfig({
  project: __dirname,
  triggers: [
    {
      expression: ['match', '*.ts', 'basename'],
      name: 'build',
      onChange: async ({ spawn, abort }) => {
        await spawn`bun run build`;
      },
    },
    {
      expression: ['match', '*.html', 'basename'],
      name: 'build-html',
      onChange: async ({ spawn }) => {
        await spawn`bun run build`;
      },
    },
    {
      expression: ['match', '*.css', 'basename'],
      name: 'build-css',
      onChange: async ({ spawn }) => {
        await spawn`bun run build`;
      },
    },
    {
      expression: ['match', 'manifest.json', 'basename'],
      name: 'build-manifest',
      onChange: async ({ spawn }) => {
        await spawn`bun run build`;
      },
    },
  ],
});
