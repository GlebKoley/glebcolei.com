import type { Metadata } from 'next';

import { getPrismicPagesData } from '@/lib/api/prismicApi';
import Maintenance from '@/lib/components/Maintenance';
import { MAINTENANCE_METADATA } from '@/lib/components/Maintenance/content';
import PageComponentsConstructor from '@/lib/pagesConstructor';
import { collectPagesMetadata } from '@/lib/utils/collectPagesMetadata';
import { isMaintenanceMode } from '@/lib/utils/isMaintenanceMode';

export const generateMetadata = async (): Promise<Metadata> => {
   if (isMaintenanceMode) return MAINTENANCE_METADATA;

   const page = await getPrismicPagesData({ isMainPage: true });

   const { url, meta_title, meta_description } = page[0].data;

   const pageMetadata = collectPagesMetadata({
      url,
      meta_title,
      meta_description,
   });

   return pageMetadata;
};

const MainPage = async () => {
   if (isMaintenanceMode) return <Maintenance />;

   const pageData = await getPrismicPagesData({ isMainPage: true });

   return <PageComponentsConstructor slices={pageData[0].data.slices} />;
};

export default MainPage;
