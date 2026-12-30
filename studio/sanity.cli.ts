import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from './project';

export default defineCliConfig({
  api: { projectId, dataset },
  // `appId` names the deployed Studio that `sanity deploy` updates.
  deployment: { autoUpdates: true, appId: 'hzoyzkvi05cr73unz8gmc4be' },
});
