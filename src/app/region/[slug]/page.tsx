import React from "react";
import { RegionView } from "../RegionView";

export default async function RegionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <RegionView slug={slug} />;
}
