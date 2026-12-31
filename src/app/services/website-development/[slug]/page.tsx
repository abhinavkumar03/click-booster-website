import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { websiteServices } from "@/data/website-services";
import { ServiceDetailTemplate } from "@/components/sections/service-detail-template";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return websiteServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const service = websiteServices.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/website-development/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      type: "website",
    },
  };
}

async function ServiceContent({ params }: Props) {
  const { slug } = await params;
  const service = websiteServices.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailTemplate service={service} />;
}

export default function WebsiteServicePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
