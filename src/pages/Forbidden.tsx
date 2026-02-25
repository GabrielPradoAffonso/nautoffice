import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Forbidden = () => {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="flex min-h-[calc(100vh-96px)] items-center justify-center">
        <div className="max-w-md text-center">
          <h1 className="typ-heading-m-medium text-card-foreground mb-2">
            Acesso não permitido
          </h1>
          <p className="typ-body-l-regular text-muted-foreground mb-4">
            A sua conta não possui permissões para aceder a esta área do sistema.
          </p>
          <Button type="button" onClick={() => navigate("/")}>
            Voltar ao painel
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Forbidden;

