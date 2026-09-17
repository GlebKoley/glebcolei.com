import type { Metadata } from 'next';

import { getPageDataByUid, getPrismicPagesData } from '@/lib/api/prismicApi';
import Maintenance from '@/lib/components/Maintenance';
import { MAINTENANCE_METADATA } from '@/lib/components/Maintenance/content';
import PageComponentsConstructor from '@/lib/pagesConstructor';
import { MetadataProps, PageParams } from '@/lib/types/common';
import { collectPagesMetadata } from '@/lib/utils/collectPagesMetadata';
import { isMaintenanceMode } from '@/lib/utils/isMaintenanceMode';

export const generateStaticParams = async () => {
   if (isMaintenanceMode) return [{ uid: 'maintenance' }];

   const pages = await getPrismicPagesData({ isMainPage: false });

   return pages.map((page) => ({ uid: page.uid }));
};

export const generateMetadata = async ({ params }: MetadataProps): Promise<Metadata> => {
   if (isMaintenanceMode) return MAINTENANCE_METADATA;

   const { uid } = await params;

   const {
      data: { url, meta_title, meta_description },
   } = await getPageDataByUid(uid);

   const pageMetadata = collectPagesMetadata({
      url,
      meta_title,
      meta_description,
   });

   return pageMetadata;
};

const Page = async ({ params }: PageParams) => {
   if (isMaintenanceMode) return <Maintenance />;

   const { uid } = await params;

   const pageData = await getPageDataByUid(uid);

   return <PageComponentsConstructor slices={pageData?.data.slices} />;
};

export default Page;
