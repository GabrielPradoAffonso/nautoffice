import { useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const mockClient = {
  name: "João Ribeiro",
  status: "Ativo",
  document: "123.456.789-00",
  phone: "+351 912 345 678",
  email: "joao.ribeiro@example.com",
  address: "Rua do Porto, 123 · Lisboa",
  boats: 3,
  since: "Jan 2022",
};

const ClientProfile = () => {
  const { clientId } = useParams<{ clientId: string }>();
  const displayId = clientId ?? "CL-2026-001";

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="typ-caption text-muted-foreground">Cliente · {displayId}</p>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="typ-heading-l text-foreground">{mockClient.name}</h1>
            <Badge className="bg-success/10 text-success border-success/20">{mockClient.status}</Badge>
          </div>
          <p className="typ-body-l-regular text-muted-foreground">
            Cliente desde {mockClient.since} · {mockClient.boats} embarcações ativas
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline">
            Editar dados
          </Button>
          <Button type="button">Novo serviço</Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="info" className="space-y-4">
        <TabsList>
          <TabsTrigger value="info">Informações pessoais</TabsTrigger>
          <TabsTrigger value="history">Histórico de serviços</TabsTrigger>
          <TabsTrigger value="financial">Resumo financeiro</TabsTrigger>
          <TabsTrigger value="documents">Documentos</TabsTrigger>
        </TabsList>

        <TabsContent value="info">
          <Card className="rounded-xl border-border shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="typ-heading-m-medium">Dados do cliente</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
              <div className="space-y-1">
                <p className="typ-body-s-medium text-muted-foreground">Nome completo</p>
                <p className="typ-body-l-regular text-card-foreground">{mockClient.name}</p>
              </div>
              <div className="space-y-1">
                <p className="typ-body-s-medium text-muted-foreground">CPF/CNPJ</p>
                <p className="typ-body-l-regular text-card-foreground">{mockClient.document}</p>
              </div>
              <div className="space-y-1">
                <p className="typ-body-s-medium text-muted-foreground">Telefone</p>
                <p className="typ-body-l-regular text-card-foreground">{mockClient.phone}</p>
              </div>
              <div className="space-y-1">
                <p className="typ-body-s-medium text-muted-foreground">Email</p>
                <p className="typ-body-l-regular text-card-foreground">{mockClient.email}</p>
              </div>
              <div className="space-y-1 md:col-span-2">
                <p className="typ-body-s-medium text-muted-foreground">Endereço</p>
                <p className="typ-body-l-regular text-card-foreground">{mockClient.address}</p>
              </div>
              <div className="space-y-1 md:col-span-2">
                <p className="typ-body-s-medium text-muted-foreground">Notas internas</p>
                <Textarea
                  placeholder="Notas visíveis apenas para a equipa interna."
                  className="typ-body-s-regular"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card className="rounded-xl border-border shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="typ-heading-m-medium">Histórico de serviços</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>Serviço</TableHead>
                      <TableHead>Embarcação</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Responsável</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="hover:bg-muted/30">
                      <TableCell className="typ-body-s-regular text-muted-foreground">20 Fev 2026</TableCell>
                      <TableCell className="typ-body-s-medium text-card-foreground">
                        Renovação de registo
                      </TableCell>
                      <TableCell className="typ-body-s-regular text-muted-foreground">Sea Breeze 42</TableCell>
                      <TableCell>
                        <Badge className="bg-success/10 text-success border-success/20">Concluído</Badge>
                      </TableCell>
                      <TableCell className="typ-body-s-regular text-muted-foreground">
                        Marta Oliveira
                      </TableCell>
                    </TableRow>
                    <TableRow className="hover:bg-muted/30">
                      <TableCell className="typ-body-s-regular text-muted-foreground">10 Jan 2026</TableCell>
                      <TableCell className="typ-body-s-medium text-card-foreground">
                        Inspeção anual
                      </TableCell>
                      <TableCell className="typ-body-s-regular text-muted-foreground">Sea Breeze 42</TableCell>
                      <TableCell>
                        <Badge className="bg-info/10 text-info border-info/20">Em progresso</Badge>
                      </TableCell>
                      <TableCell className="typ-body-s-regular text-muted-foreground">Bruno Costa</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="rounded-xl border-border shadow-sm lg:col-span-2">
              <CardHeader className="pb-4">
                <CardTitle className="typ-heading-m-medium">Resumo financeiro</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-3">
                <div className="space-y-1">
                  <p className="typ-body-s-medium text-muted-foreground">Saldo em aberto</p>
                  <p className="typ-heading-m-medium text-card-foreground">€ 1.250,00</p>
                </div>
                <div className="space-y-1">
                  <p className="typ-body-s-medium text-muted-foreground">Pagamentos em dia</p>
                  <p className="typ-heading-m-medium text-success">92%</p>
                </div>
                <div className="space-y-1">
                  <p className="typ-body-s-medium text-muted-foreground">Último pagamento</p>
                  <p className="typ-body-l-regular text-card-foreground">05 Fev 2026</p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="typ-heading-m-medium">Contactos principais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <div className="space-y-0.5">
                  <p className="typ-body-s-medium text-card-foreground">Responsável financeiro</p>
                  <p className="typ-body-s-regular text-muted-foreground">financeiro@example.com</p>
                </div>
                <div className="space-y-0.5">
                  <p className="typ-body-s-medium text-card-foreground">Condições de pagamento</p>
                  <p className="typ-body-s-regular text-muted-foreground">30 dias · Fim de mês</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="documents">
          <Card className="rounded-xl border-dashed border-border bg-card/80 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="typ-heading-m-medium">Documentos do cliente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted/40 px-4 py-6 text-center">
                <p className="typ-body-l-medium text-card-foreground">
                  Arraste ficheiros para aqui ou clique para carregar
                </p>
                <p className="typ-body-s-regular text-muted-foreground">
                  Formatos permitidos: PDF, JPG, PNG · Máx. 10 MB por ficheiro
                </p>
                <Button type="button" size="sm">
                  Carregar documento
                </Button>
              </div>

              <div className="space-y-2">
                <p className="typ-body-s-medium text-muted-foreground">Documentos recentes</p>
                <div className="divide-y divide-border rounded-lg border border-border bg-background">
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="typ-body-s-medium text-card-foreground">Documento de identificação</p>
                      <p className="typ-body-s-regular text-muted-foreground">Atualizado em 12 Fev 2026</p>
                    </div>
                    <Button type="button" variant="outline" size="sm">
                      Transferir
                    </Button>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="typ-body-s-medium text-card-foreground">Comprovativo de morada</p>
                      <p className="typ-body-s-regular text-muted-foreground">Atualizado em 03 Jan 2026</p>
                    </div>
                    <Button type="button" variant="outline" size="sm">
                      Transferir
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default ClientProfile;

