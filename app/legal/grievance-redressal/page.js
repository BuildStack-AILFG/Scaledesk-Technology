import LegalPage from "../../components/pages/LegalPage";
import { grievancePage } from "../../../lib/legal/pages";

export default function Page() {
  return <LegalPage page={grievancePage} currentPath="/legal/grievance-redressal" />;
}
