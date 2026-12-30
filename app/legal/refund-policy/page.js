import LegalPage from "../../components/pages/LegalPage";
import { refundPolicy } from "../../../lib/legal/pages";

export default function Page() {
  return <LegalPage page={refundPolicy} currentPath="/legal/refund-policy" />;
}
