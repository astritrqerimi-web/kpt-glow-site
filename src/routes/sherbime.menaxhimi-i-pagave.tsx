import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { servicePageHead } from "@/lib/service-head";
import { PAYROLL_PAGE } from "@/lib/service-pages";
import { companyQuery } from "@/lib/site-content";

export const Route = createFileRoute("/sherbime/menaxhimi-i-pagave")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(companyQuery()),
  head: ({ match }) => servicePageHead(PAYROLL_PAGE, match.context.lang),
  component: () => <ServicePage content={PAYROLL_PAGE} />,
});
