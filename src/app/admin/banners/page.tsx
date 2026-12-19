import { listBanners, listPageBanners } from "@/backend/banners";
import { BannerManager } from "@/components/banner-manager";

export default async function AdminBannersPage() {
  const [banners, pageBanners] = await Promise.all([listBanners(), listPageBanners()]);

  return (
    <div className="admin-stack">
      <div className="admin-head">
        <div>
          <p className="admin-eyebrow">Homepage & Pages</p>
          <h1>Banners</h1>
        </div>
      </div>
      <BannerManager banners={banners} pageBanners={pageBanners} />
    </div>
  );
}
