import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { servicePageHead } from "@/lib/service-head";
import { TAX_VAT_PAGE } from "@/lib/service-pages";
import { companyQuery } from "@/lib/site-content";

export const Route = createFileRoute("/sherbime/deklarime-tatimore-tvsh")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(companyQuery()),
  head: ({ match }) => servicePageHead(TAX_VAT_PAGE, match.context.lang),
  component: () => <ServicePage content={TAX_VAT_PAGE} />,
});
