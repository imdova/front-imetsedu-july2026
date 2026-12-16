"use client";

import { RouteError, type RouteErrorProps } from "@/components/shared/route-error";

export default function InstructorError(props: RouteErrorProps) {
  return <RouteError {...props} home="/instructor/dashboard" />;
}
