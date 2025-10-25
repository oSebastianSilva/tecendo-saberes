"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { jwtDecode } from "jwt-decode";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect } from "react";
import { ThemeSwitcher } from "../themeSwicher";

interface JwtPayload {
  exp: number;
  userId?: string;
  username?: string;
  role?: string;
}

export function Header() {
  const { isAuthenticated, logout, userRole, username } = useAuth();
  const isAdmin = userRole === "ADMIN";
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = useCallback(() => {
    logout();
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    router.push("/login");
  }, [router, logout]);

  useEffect(() => {
    const checkTokenExpiration = () => {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const decoded: JwtPayload = jwtDecode<JwtPayload>(token);
          const currentTime = Date.now() / 1000;

          if (decoded.username) {
            localStorage.setItem("username", decoded.username);
          }

          if (decoded.exp < currentTime) {
            alert("Sua sessão expirou. Faça login novamente.");
            handleLogout();
          }
        } catch (err) {
          console.log("Token inválido: ", err);
          handleLogout();
        }
      }
    };

    checkTokenExpiration();
    const interval = setInterval(checkTokenExpiration, 5000);

    return () => clearInterval(interval);
  }, [handleLogout]);

  function isLinkActive(pathname: string | null, href: string): boolean {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <header>
      <nav className="navbar bg-body fixed-top navbar-expand-lg border-bottom border-1 py-2 px-5">
        <div className="container-fluid mx-5">
          {/* button collapse para responsividade */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 fs-6">
              <li className="nav-item me-2">
                <Link
                  className={`navbar justify-content-start link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-25-hover ms-3
                    ${
                      isLinkActive(pathname, "/")
                        ? "text-primary link-underline-primary"
                        : "text-body-emphasis link-underline"
                    }`}
                  aria-current="page"
                  href="/"
                >
                  <i className="bi bi-house me-2"></i>
                  Início
                </Link>
              </li>

              <li className="nav-item me-2">
                <Link
                  className={`navbar justify-content-start link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-25-hover ms-3
                    ${
                      isLinkActive(pathname, "/cultural-aspects")
                        ? "text-primary link-underline-primary"
                        : "text-body-emphasis link-underline"
                    }`}
                  aria-current="page"
                  href="/cultural-aspects"
                >
                  <i className="bi bi-puzzle me-2"></i>
                  Aspectos Culturais
                </Link>
              </li>
              <li className="nav-item me-2">
                <Link
                  className={`navbar justify-content-start link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-25-hover ms-3
                    ${
                      isLinkActive(pathname, "/languages")
                        ? "text-primary link-underline-primary"
                        : "text-body-emphasis link-underline"
                    }`}
                  aria-current="page"
                  href="/languages"
                >
                  <i className="bi bi-translate me-2"></i>
                  Línguas
                </Link>
              </li>
              <li className="nav-item me-2">
                <Link
                  className={`navbar justify-content-start link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-25-hover ms-3
                    ${
                      isLinkActive(pathname, "/original-peoples")
                        ? "text-primary link-underline-primary"
                        : "text-body-emphasis link-underline"
                    }`}
                  aria-current="page"
                  href="/original-peoples"
                >
                  <i className="bi bi-people me-2"></i>
                  Povos Originários
                </Link>
              </li>
              <li className="nav-item me-2">
                <Link
                  className={`navbar justify-content-start link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-25-hover ms-3
                    ${
                      isLinkActive(pathname, "/regions")
                        ? "text-primary link-underline-primary"
                        : "text-body-emphasis link-underline"
                    }`}
                  aria-current="page"
                  href="/regions"
                >
                  <i className="bi bi-globe-americas me-2"></i>
                  Regiões
                </Link>
              </li>
              <li className="nav-item me-2">
                <Link
                  className={`navbar justify-content-start link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-25-hover ms-3
                    ${
                      isLinkActive(pathname, "/terminologies")
                        ? "text-primary link-underline-primary"
                        : "text-body-emphasis link-underline"
                    }`}
                  aria-current="page"
                  href="/terminologies"
                >
                  <i className="bi bi-justify-left me-2"></i>
                  Terminologias
                </Link>
              </li>
            </ul>

            <div className="ms-auto">
              <ThemeSwitcher />
            </div>
          </div>

          {isAuthenticated ? (
            <div className="navbar-nav mb-2 mb-lg-0">
              <ul className="navbar-nav dropdown">
                <li className="nav-item dropdown">
                  <button
                    className="btn border-0 dropdown-toggle me-3 p-0"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="bi bi-person-check me-2"></i>
                    {"Olá, " + username}
                  </button>

                  <ul className="dropdown-menu dropdown-menu-dark rounded-1">
                    <li>
                      <Link
                        className="btn btn-outline-primary border-0 rounded-0 w-100 p-0"
                        href="/profile"
                      >
                        <button
                          className="btn text-start text-white w-100 rounded-0 px-2 py-1"
                          type="button"
                        >
                          <i className="bi bi-person-gear me-2"></i>
                          Minha Conta
                        </button>
                      </Link>
                    </li>

                    {isAdmin ? (
                      <li>
                        <Link
                          className="btn btn-outline-primary border-0 rounded-0 w-100 p-0"
                          href="/users"
                        >
                          <button
                            className="btn text-start text-white w-100 rounded-0 px-2 py-1"
                            type="button"
                          >
                            <i className="bi bi-people me-2"></i>
                            Gerenciar Usuários
                          </button>
                        </Link>
                      </li>
                    ) : (
                      <></>
                    )}

                    <li>
                      <hr className="dropdown-divider bg-secondary" />
                      <button
                        className="btn btn-outline-danger border-0 rounded-0 w-100 text-start px- py-1"
                        type="button"
                        onClick={handleLogout}
                      >
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Sair
                      </button>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          ) : (
            <div className="navbar-nav mb-2 mb-lg-0">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link
                    className={`navbar justify-content-start link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-25-hover me-3
                    ${
                      isLinkActive(pathname, "/login")
                        ? "text-primary link-underline-primary"
                        : "text-body-emphasis link-underline"
                    }
                  `}
                    aria-current="page"
                    href="/login"
                  >
                    <i className="bi bi-person-lock pe-2"></i>
                    Entrar
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className={`navbar justify-content-start link-offset-2 link-offset-3-hover link-underline-opacity-0 link-underline-opacity-25-hover me-3
                    ${
                      isLinkActive(pathname, "/register")
                        ? "text-primary link-underline-primary"
                        : "text-body-emphasis link-underline"
                    }
                  `}
                    aria-current="page"
                    href="/register"
                  >
                    <i className="bi bi-person-add pe-2"></i>
                    Cadastre-se
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
