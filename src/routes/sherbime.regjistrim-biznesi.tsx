import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { servicePageHead } from "@/lib/service-head";
import { BUSINESS_REGISTRATION_PAGE } from "@/lib/service-pages";
import { companyQuery } from "@/lib/site-content";

export const Route = createFileRoute("/sherbime/regjistrim-biznesi")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(companyQuery()),
  head: ({ match }) => servicePageHead(BUSINESS_REGISTRATION_PAGE, match.context.lang),
  component: () => <ServicePage content={BUSINESS_REGISTRATION_PAGE} />,
});
