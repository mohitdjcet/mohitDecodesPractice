import LeadsPage from "@/components/LeadsPage";

export const metadata = {
  title: "Marketing Leads Vault",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LeadsRoute() {
  return <LeadsPage />;
}
