import NavigationProvider from "./nav-provider";

export const Provider = ({ children }: { children: React.ReactNode }) => {
  return <NavigationProvider>{children}</NavigationProvider>;
};
