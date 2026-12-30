import LegalPage from "../../components/pages/LegalPage";
import { dataProcessing } from "../../../lib/legal/pages";

export default function Page() {
  return <LegalPage page={dataProcessing} currentPath="/legal/data-processing" />;
}
