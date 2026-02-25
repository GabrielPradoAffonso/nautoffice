import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const Settings = () => {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Configurações</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Gestão de utilizadores, permissões, parâmetros do sistema e modelos de documentos.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* User management */}
        <Card className="rounded-xl border-border shadow-sm lg:col-span-2">
          <CardHeader className="pb-3 flex flex-row items-center justify-between gap-3">
            <div>
              <CardTitle className="typ-heading-m-medium">Utilizadores</CardTitle>
              <p className="typ-body-s-regular text-muted-foreground">
                Gestão de acesso apenas para administradores do sistema.
              </p>
            </div>
            <Button type="button" className="shrink-0">
              Novo utilizador
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="px-5 py-3 text-left font-medium">Nome</th>
                    <th className="px-5 py-3 text-left font-medium">Email</th>
                    <th className="px-5 py-3 text-left font-medium">Perfil</th>
                    <th className="px-5 py-3 text-left font-medium">Estado</th>
                    <th className="px-5 py-3 text-left font-medium">Último acesso</th>
                    <th className="px-5 py-3 text-left font-medium" />
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                    <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                      Maria Santos
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">
                      maria.santos@example.com
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        Administrador
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge className="bg-success/10 text-success border-success/20">Ativo</Badge>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">Hoje · 09:15</td>
                    <td className="px-5 py-3.5 text-right">
                      <Button type="button" size="sm" variant="outline">
                        Gerir
                      </Button>
                    </td>
                  </tr>
                  <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                    <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                      Bruno Costa
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">
                      bruno.costa@example.com
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge className="bg-info/10 text-info border-info/20">Gestor</Badge>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge className="bg-success/10 text-success border-success/20">Ativo</Badge>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">Ontem · 17:42</td>
                    <td className="px-5 py-3.5 text-right">
                      <Button type="button" size="sm" variant="outline">
                        Gerir
                      </Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* System configuration */}
        <Card className="rounded-xl border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="typ-heading-m-medium">Configurações do sistema</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="typ-body-s-medium text-card-foreground">Notificações por email</p>
                <p className="typ-body-s-regular text-muted-foreground">
                  Enviar lembretes automáticos de prazos aos clientes.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="typ-body-s-medium text-card-foreground">Alertas de vencimento</p>
                <p className="typ-body-s-regular text-muted-foreground">
                  Destacar processos e embarcações com prazos próximos.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="typ-body-s-medium text-card-foreground">Modo escuro automático</p>
                <p className="typ-body-s-regular text-muted-foreground">
                  Ajustar o tema de acordo com o sistema operativo.
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Document templates */}
      <div className="mt-4 rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <p className="typ-heading-m-medium text-card-foreground">Modelos de documentos</p>
            <p className="typ-body-s-regular text-muted-foreground">
              Centralize os modelos utilizados para geração automática de documentos.
            </p>
          </div>
          <Button type="button" variant="outline">
            Novo modelo
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-5 py-3 text-left font-medium">Modelo</th>
                <th className="px-5 py-3 text-left font-medium">Tipo</th>
                <th className="px-5 py-3 text-left font-medium">Última atualização</th>
                <th className="px-5 py-3 text-left font-medium">Utilizado em</th>
                <th className="px-5 py-3 text-left font-medium" />
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                  Contrato padrão de serviços
                </td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">Contrato</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">10 Fev 2026</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">Serviços gerais</td>
                <td className="px-5 py-3.5 text-right">
                  <Button type="button" size="sm" variant="outline">
                    Editar
                  </Button>
                </td>
              </tr>
              <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                  Procuração para Capitania
                </td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">Procuração</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">05 Jan 2026</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">Registos e inspeções</td>
                <td className="px-5 py-3.5 text-right">
                  <Button type="button" size="sm" variant="outline">
                    Editar
                  </Button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;

