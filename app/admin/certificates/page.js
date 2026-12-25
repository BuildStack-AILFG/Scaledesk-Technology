import { redirect } from "next/navigation";
import CertificatesAdmin from "../../components/certificates/CertificatesAdmin";
import { getAdminSession } from "../../../lib/session";

export const metadata = { title: "Certificates | HR Admin Portal" };

export default async function AdminCertificatesPage() {
  if (!(await getAdminSession())) redirect("/admin");
  return <CertificatesAdmin />;
}
