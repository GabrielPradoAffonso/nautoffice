import { useParams, Link } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const mockBoat = {
  name: "Sea Breeze 42",
  registration: "PT-1234-AA",
  type: "Veleiro de recreio",
  length: "12,8 m",
  beam: "3,9 m",
  year: "2018",
  engine: "Volvo Penta D2-55",
  owner: {
    id: "CL-2026-001",
    name: "João Ribeiro",
    document: "123.456.789-00",
  },
  tieExpires: "15 Mar 2026",
  insuranceExpires: "10 Abr 2026",
  status: "Ativa",
};

const BoatDetails = () => {
  const { boatId } = useParams<{ boatId: string }>();
  const displayId = boatId ?? "BT-1001";

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="typ-caption text-muted-foreground">Embarcação · {displayId}</p>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="typ-heading-l text-foreground">{mockBoat.name}</h1>
            <Badge className="bg-success/10 text-success border-success/20">{mockBoat.status}</Badge>
          </div>
          <p className="typ-body-l-regular text-muted-foreground">
            Registo {mockBoat.registration} · Propriedade de{" "}
            <Link
              to={`/clients/${mockBoat.owner.id}`}
              className="text-primary hover:text-primary/90 hover:underline"
            >
              {mockBoat.owner.name}
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline">
            Gerar check-list de inspeção
          </Button>
          <Button type="button">Novo serviço</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Technical information */}
        <Card className="rounded-xl border-border shadow-sm lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="typ-heading-m-medium">Informação técnica</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="space-y-1">
              <p className="typ-body-s-medium text-muted-foreground">Tipo de embarcação</p>
              <p className="typ-body-l-regular text-card-foreground">{mockBoat.type}</p>
            </div>
            <div className="space-y-1">
              <p className="typ-body-s-medium text-muted-foreground">Ano de construção</p>
              <p className="typ-body-l-regular text-card-foreground">{mockBoat.year}</p>
            </div>
            <div className="space-y-1">
              <p className="typ-body-s-medium text-muted-foreground">Comprimento</p>
              <p className="typ-body-l-regular text-card-foreground">{mockBoat.length}</p>
            </div>
            <div className="space-y-1">
              <p className="typ-body-s-medium text-muted-foreground">Boca</p>
              <p className="typ-body-l-regular text-card-foreground">{mockBoat.beam}</p>
            </div>
            <div className="space-y-1 md:col-span-2">
              <p className="typ-body-s-medium text-muted-foreground">Motor</p>
              <p className="typ-body-l-regular text-card-foreground">{mockBoat.engine}</p>
            </div>
          </CardContent>
        </Card>

        {/* Owner card */}
        <Card className="rounded-xl border-border shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="typ-heading-m-medium">Proprietário</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-0">
            <p className="typ-body-l-medium text-card-foreground">{mockBoat.owner.name}</p>
            <p className="typ-body-s-regular text-muted-foreground">
              CPF/CNPJ {mockBoat.owner.document}
            </p>
            <Button asChild type="button" variant="outline" size="sm" className="mt-2">
              <Link to={`/clients/${mockBoat.owner.id}`}>Ver ficha do cliente</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Documents */}
        <Card className="rounded-xl border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="typ-heading-m-medium">Documentos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            <div className="space-y-1">
              <p className="typ-body-s-medium text-muted-foreground">Validade TIE</p>
              <p className="typ-body-l-regular text-card-foreground">{mockBoat.tieExpires}</p>
            </div>
            <div className="space-y-1">
              <p className="typ-body-s-medium text-muted-foreground">Seguro</p>
              <p className="typ-body-l-regular text-card-foreground">
                {mockBoat.insuranceExpires}
              </p>
            </div>
            <div className="mt-2 space-y-2">
              <Button type="button" variant="outline" size="sm">
                Carregar documento de registo
              </Button>
              <Button type="button" variant="outline" size="sm">
                Carregar apólice de seguro
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Service history */}
        <Card className="rounded-xl border-border shadow-sm lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="typ-heading-m-medium">Histórico de serviços</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            <div className="flex items-start justify-between rounded-lg border border-border bg-background px-4 py-3">
              <div>
                <p className="typ-body-s-medium text-card-foreground">
                  Inspeção anual · Capitania de Lisboa
                </p>
                <p className="typ-body-s-regular text-muted-foreground">
                  Concluída em 20 Fev 2026 · Processo NP-2026-001
                </p>
              </div>
              <Badge className="bg-success/10 text-success border-success/20">Concluído</Badge>
            </div>
            <div className="flex items-start justify-between rounded-lg border border-border bg-background px-4 py-3">
              <div>
                <p className="typ-body-s-medium text-card-foreground">
                  Renovação de seguro · Companhia Atlântica
                </p>
                <p className="typ-body-s-regular text-muted-foreground">
                  Em curso · Previsão de conclusão 10 Mar 2026
                </p>
              </div>
              <Badge className="bg-info/10 text-info border-info/20">Em progresso</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BoatDetails;

