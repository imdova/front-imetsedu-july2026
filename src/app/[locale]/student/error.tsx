"use client";

import { RouteError, type RouteErrorProps } from "@/components/shared/route-error";

export default function StudentError(props: RouteErrorProps) {
  return <RouteError {...props} home="/student/courses" />;
}
