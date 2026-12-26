import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { servicePageHead } from "@/lib/service-head";
import { ACCOUNTING_PAGE } from "@/lib/service-pages";
import { companyQuery } from "@/lib/site-content";

export const Route = createFileRoute("/sherbime/kontabilitet")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(companyQuery()),
  head: ({ match }) => servicePageHead(ACCOUNTING_PAGE, match.context.lang),
  component: () => <ServicePage content={ACCOUNTING_PAGE} />,
});
