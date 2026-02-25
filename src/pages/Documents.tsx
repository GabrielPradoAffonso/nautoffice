import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

type DocumentStatus = "signed" | "pending";

interface DocumentRow {
  id: string;
  name: string;
  client: string;
  service: string;
  status: DocumentStatus;
  createdAt: string;
}

const documents: DocumentRow[] = [
  {
    id: "DOC-001",
    name: "Contrato de prestação de serviços",
    client: "João Ribeiro",
    service: "Renovação de registo",
    status: "signed",
    createdAt: "20 Fev 2026",
  },
  {
    id: "DOC-002",
    name: "Procuração",
    client: "Ana Costa",
    service: "Inspeção anual",
    status: "pending",
    createdAt: "19 Fev 2026",
  },
  {
    id: "DOC-003",
    name: "Comprovativo de pagamento de taxas",
    client: "Miguel Ferreira",
    service: "Renovação de seguro",
    status: "signed",
    createdAt: "18 Fev 2026",
  },
];

function getDocumentStatusBadge(status: DocumentStatus) {
  if (status === "signed") {
    return <Badge className="bg-success/10 text-success border-success/20">Assinado</Badge>;
  }
  return <Badge className="bg-warning/10 text-warning border-warning/20">Pendente assinatura</Badge>;
}

const Documents = () => {
  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Documentos</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Gestão dos documentos gerados, assinaturas eletrónicas e ficheiros associados.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-border bg-card p-4 shadow-sm">
        <div className="mb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Pesquisar por nome do documento ou cliente"
              className="h-9 pl-9 typ-body-s-regular"
            />
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Cliente</span>
            <Input placeholder="Nome do cliente" className="h-9 typ-body-s-regular" />
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Serviço</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue placeholder="Todos os serviços" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="registry">Registos e renovação</SelectItem>
                <SelectItem value="inspection">Inspeções</SelectItem>
                <SelectItem value="insurance">Seguros</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Estado</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="signed">Assinado</SelectItem>
                <SelectItem value="pending">Pendente assinatura</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <p className="typ-heading-m-medium text-card-foreground">Documentos gerados</p>
            <p className="typ-body-s-regular text-muted-foreground">
              Visualização consolidada dos documentos emitidos pelo sistema.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="outline" size="sm">
              Exportar lista (Excel)
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-5 py-3 text-left font-medium">Documento</th>
                <th className="px-5 py-3 text-left font-medium">Cliente</th>
                <th className="px-5 py-3 text-left font-medium">Serviço</th>
                <th className="px-5 py-3 text-left font-medium">Estado</th>
                <th className="px-5 py-3 text-left font-medium">Criado em</th>
                <th className="px-5 py-3 text-left font-medium" />
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr
                  key={doc.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-muted/30"
                >
                  <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                    {doc.name}
                  </td>
                  <td className="px-5 py-3.5 text-sm text-card-foreground">
                    <Link
                      to="/clients/CL-2026-001"
                      className="hover:text-primary hover:underline"
                    >
                      {doc.client}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{doc.service}</td>
                  <td className="px-5 py-3.5">{getDocumentStatusBadge(doc.status)}</td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{doc.createdAt}</td>
                  <td className="px-5 py-3.5 text-right text-sm">
                    <div className="flex justify-end gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button type="button" size="sm" variant="outline">
                            Pré-visualizar
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle className="typ-heading-m-medium">
                              Pré-visualização · {doc.name}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="mt-2 rounded-lg border border-border bg-muted/40 p-4">
                            <p className="typ-body-s-regular text-muted-foreground">
                              Área reservada à pré-visualização do documento (PDF ou modelo gerado).
                              Utilize esta pré-visualização para validar os dados antes de enviar para
                              assinatura.
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button type="button" size="sm">
                        Transferir
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Documents;

