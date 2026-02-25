import { DashboardLayout } from "@/components/DashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: "inspection" | "registry" | "insurance" | "other";
  processId: string;
}

const events: CalendarEvent[] = [
  {
    id: "EV-1",
    title: "Inspeção anual · Sea Breeze 42",
    date: "2026-02-25",
    time: "10:00",
    type: "inspection",
    processId: "NP-2026-001",
  },
  {
    id: "EV-2",
    title: "Entrega de documentos · Horizon 35",
    date: "2026-02-26",
    time: "15:00",
    type: "registry",
    processId: "NP-2026-002",
  },
  {
    id: "EV-3",
    title: "Renovação de seguro · Blue Wave 28",
    date: "2026-02-27",
    time: "11:30",
    type: "insurance",
    processId: "NP-2026-003",
  },
];

function getTypeChip(type: CalendarEvent["type"]) {
  if (type === "inspection") {
    return (
      <span className="inline-flex rounded-full bg-info/10 px-2 py-0.5 text-xs font-medium text-info">
        Inspeção
      </span>
    );
  }
  if (type === "registry") {
    return (
      <span className="inline-flex rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
        Registo
      </span>
    );
  }
  if (type === "insurance") {
    return (
      <span className="inline-flex rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
        Seguro
      </span>
    );
  }
  return (
    <span className="inline-flex rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
      Outro
    </span>
  );
}

const CalendarPage = () => {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Calendário</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Planeamento mensal das inspeções, renovações e prazos críticos.
          </p>
        </div>
      </div>

      <Tabs defaultValue="month" className="space-y-4">
        <TabsList>
          <TabsTrigger value="month">Vista mensal</TabsTrigger>
          <TabsTrigger value="week">Vista semanal</TabsTrigger>
        </TabsList>

        <TabsContent value="month">
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="rounded-xl border-border shadow-sm lg:col-span-2">
              <CardHeader className="pb-3">
                <CardTitle className="typ-heading-m-medium">Calendário mensal</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <Calendar mode="single" className="rounded-md border border-border bg-card" />
              </CardContent>
            </Card>

            <Card className="rounded-xl border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="typ-heading-m-medium">Eventos do período</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                {events.map((event) => (
                  <Link
                    key={event.id}
                    to={`/services/${event.processId}`}
                    className="block rounded-lg border border-border bg-background px-3 py-2 hover:border-primary/50 hover:bg-muted/50"
                  >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <p className="typ-body-s-medium text-card-foreground">{event.title}</p>
                      {getTypeChip(event.type)}
                    </div>
                    <p className="typ-caption text-muted-foreground">
                      {event.date} · {event.time}
                    </p>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="week">
          <Card className="rounded-xl border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="typ-heading-m-medium">Agenda semanal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {["Segunda", "Terça", "Quarta", "Quinta", "Sexta"].map((day) => (
                <div key={day} className="space-y-1">
                  <p className="typ-body-s-medium text-muted-foreground">{day}</p>
                  <div className="space-y-1">
                    {events
                      .filter((event) => day.startsWith("Se") || day.startsWith("Qu") || day.startsWith("Te"))
                      .map((event) => (
                        <Link
                          key={event.id + day}
                          to={`/services/${event.processId}`}
                          className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 hover:border-primary/50 hover:bg-muted/50"
                        >
                          <div>
                            <p className="typ-body-s-medium text-card-foreground">{event.title}</p>
                            <p className="typ-caption text-muted-foreground">{event.time}</p>
                          </div>
                          {getTypeChip(event.type)}
                        </Link>
                      ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default CalendarPage;

