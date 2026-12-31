import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GeneralServiceTemplate } from "@/components/sections/general-service-template";
import { otherServices } from "@/data/other-services";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return otherServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = otherServices.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `https://clickboosteragency.com/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `https://clickboosteragency.com/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = otherServices.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return <GeneralServiceTemplate service={service} />;
}