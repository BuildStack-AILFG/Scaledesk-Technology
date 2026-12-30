import LegalPage from "../../components/pages/LegalPage";
import { subprocessors } from "../../../lib/legal/pages";

export default function Page() {
  return <LegalPage page={subprocessors} currentPath="/legal/subprocessors" />;
}
