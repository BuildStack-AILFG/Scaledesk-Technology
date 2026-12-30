import LegalPage from "../../components/pages/LegalPage";
import { acceptableUse } from "../../../lib/legal/pages";

export default function Page() {
  return <LegalPage page={acceptableUse} currentPath="/legal/acceptable-use" />;
}
