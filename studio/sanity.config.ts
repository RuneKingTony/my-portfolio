import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { dataset, projectId } from './project';
import { post } from './schema/post';

export default defineConfig({
  name: 'default',
  title: 'Anthony Nkwa · Logbook',
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: { types: [post] },
});
