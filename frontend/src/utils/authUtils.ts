import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

export const handleAuthError = (
  status: number,
  router: AppRouterInstance
): boolean => {
  if (status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    alert("Sua sessão expirou ou é inválida. Por favor, faça login novamente.");
    router.push("/login");
    router.refresh();

    setTimeout(() => {
      console.log(
        "handleAuthError: Redirecionando para /login e forçando refresh após delay."
      );
      router.push("/login");
      router.refresh();
    }, 50);

    return true;
  }
  return false;
};
