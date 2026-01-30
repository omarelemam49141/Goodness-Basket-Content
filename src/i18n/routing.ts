import { createNavigation } from "next-intl/navigation";
import { locales } from "./navigation";

export const { Link, redirect, usePathname, useRouter } = createNavigation({
  locales,
});
