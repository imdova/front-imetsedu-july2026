"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { MessageCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { dal } from "@/lib/dal";
import type { ContactMessage } from "@/lib/db/landing-cms";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/shared/data-table/data-table";
import { useConfirm } from "@/hooks/use-confirm";
import { timeAgo } from "@/lib/utils/time-ago";

/** Messages sent from the public contact page (read + delete). */
export function ContactMessagesPanel({ initial }: { initial: ContactMessage[] }) {
  const { confirm, Confirmation } = useConfirm();
  const [rows, setRows] = React.useState(initial);
  const [search, setSearch] = React.useState("");
  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return q
      ? rows.filter((m) => [m.name, m.email, m.phone ?? "", m.message].some((v) => v.toLowerCase().includes(q)))
      : rows;
  }, [rows, search]);

  const remove = async (m: ContactMessage) => {
    if (!(await confirm({ title: "Delete message", description: `From ${m.name}?`, confirmText: "Delete", variant: "destructive" }))) return;
    const res = await dal.landing.deleteContactMessage(m.id);
    if (res.ok) { setRows((p) => p.filter((x) => x.id !== m.id)); toast.success("Message deleted"); } else toast.error(res.error);
  };

  const columns: ColumnDef<ContactMessage>[] = [
    { accessorKey: "name", header: "From", cell: ({ row }) => <span className="font-medium">{row.original.name}</span> },
    {
      id: "contact", header: "Contact",
      cell: ({ row }) => (
        <div className="flex flex-col gap-0.5 text-sm">
          <a href={`mailto:${row.original.email}`} className="text-primary hover:underline">{row.original.email}</a>
          {row.original.phone && <span dir="ltr" className="inline-flex items-center gap-1 text-muted-foreground"><MessageCircle className="size-3" />{row.original.phone}</span>}
        </div>
      ),
    },
    // The full text: this page is the only place a returning contact's message appears.
    { accessorKey: "message", header: "Message", cell: ({ row }) => <p dir="auto" className="min-w-64 max-w-xl whitespace-pre-wrap break-words text-sm">{row.original.message}</p> },
    { accessorKey: "createdAt", header: "When", cell: ({ row }) => <span className="text-sm text-muted-foreground">{timeAgo(row.original.createdAt)}</span> },
    { id: "actions", header: "", cell: ({ row }) => <div className="flex justify-end"><Button variant="ghost" size="sm" aria-label="Delete message" onClick={() => remove(row.original)}><Trash2 className="size-4 text-destructive" /></Button></div> },
  ];

  return (
    <>
      <DataTable
        columns={columns} data={filtered} pageSize={8}
        toolbar={() => <Input placeholder="Search name, email, phone, message…" value={search} onChange={(e) => setSearch(e.target.value)} className="sm:max-w-xs" />}
        emptyState={<div className="text-sm text-muted-foreground">No messages.</div>}
      />
      {Confirmation}
    </>
  );
}
