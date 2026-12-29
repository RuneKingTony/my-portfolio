import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from './project';

export default defineCliConfig({
  api: { projectId, dataset },
  // The first `sanity deploy` prints an app ID; add it here as `appId`.
  deployment: { autoUpdates: true, appId: 'hzoyzkvi05cr73unz8gmc4be' },
});
