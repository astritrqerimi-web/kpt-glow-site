import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { servicePageHead } from "@/lib/service-head";
import { FINANCIAL_SOFTWARE_PAGE } from "@/lib/service-pages";
import { companyQuery } from "@/lib/site-content";

export const Route = createFileRoute("/sherbime/program-financiar-digjitalizim")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(companyQuery()),
  head: ({ match }) => servicePageHead(FINANCIAL_SOFTWARE_PAGE, match.context.lang),
  component: () => <ServicePage content={FINANCIAL_SOFTWARE_PAGE} />,
});
