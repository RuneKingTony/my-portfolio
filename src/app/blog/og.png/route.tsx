import { previewImage } from '@/features/blog/preview-image';

export const dynamic = 'force-static';

export const GET = () =>
  previewImage({
    kicker: 'Anthony Nkwa',
    title: 'Logbook',
    byline: 'Notes from building my projects',
    accent: '--ink',
  });
