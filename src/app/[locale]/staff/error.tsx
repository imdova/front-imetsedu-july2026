"use client";

import { RouteError, type RouteErrorProps } from "@/components/shared/route-error";

export default function StaffError(props: RouteErrorProps) {
  return <RouteError {...props} home="/admin/dashboard" />;
}
