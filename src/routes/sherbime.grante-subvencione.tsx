import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { servicePageHead } from "@/lib/service-head";
import { GRANTS_SUBSIDIES_PAGE } from "@/lib/service-pages";
import { companyQuery } from "@/lib/site-content";

export const Route = createFileRoute("/sherbime/grante-subvencione")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(companyQuery()),
  head: ({ match }) => servicePageHead(GRANTS_SUBSIDIES_PAGE, match.context.lang),
  component: () => <ServicePage content={GRANTS_SUBSIDIES_PAGE} />,
});
