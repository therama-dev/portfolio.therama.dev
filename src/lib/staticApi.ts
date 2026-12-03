// Read-only access to public reference data on https://apps-api.therama.dev.

const APPS_API_URL = (
  (import.meta.env.VITE_APPS_API_URL as string | undefined) ?? "https://apps-api.therama.dev"
).replace(/\/$/, "");

export type SocialLink = {
  $id?: string;
  platform?: string;
  url?: string;
  icon?: string;
  display_name?: string;
  order?: number;
  is_active?: boolean;
};

type SocialLinkRow = {
  id: string;
  platform: string;
  url: string;
  icon: string;
  display_name: string;
  sort_order: number;
  is_active: boolean;
};

export async function getSocialLinks(): Promise<SocialLink[]> {
  try {
    const resp = await fetch(`${APPS_API_URL}/v1/social-links`);
    if (!resp.ok) {
      throw new Error(`apps-api social-links: ${resp.status} ${await resp.text().catch(() => "")}`);
    }
    const rows = (await resp.json()) as SocialLinkRow[];
    return rows.map((r) => ({
      $id: r.id,
      platform: r.platform,
      url: r.url,
      icon: r.icon,
      display_name: r.display_name,
      order: r.sort_order,
      is_active: r.is_active,
    }));
  } catch (err) {
    console.error("Error fetching social links", err);
    return [];
  }
}
