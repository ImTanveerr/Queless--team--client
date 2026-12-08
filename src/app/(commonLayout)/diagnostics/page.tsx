import ComingSoonPage from "@/components/modules/Home/ComingSoonPage"
import { FlaskConical } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = { title: "Diagnostics" }

const DiagnosticsPage = () => (
  <ComingSoonPage
    icon={FlaskConical}
    eyebrow="Diagnostics"
    title="Book lab tests without the queue"
    description="Schedule blood tests and scans at partner labs, get a time slot like your doctor visits, and receive reports straight into your health records."
    plans={["Book tests at partner labs with a time slot", "Home sample collection", "Reports delivered to your health records", "Doctors see results before your follow-up"]}
  />
)

export default DiagnosticsPage
