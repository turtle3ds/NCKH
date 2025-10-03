"use client";

// Admin → Messages: Simple inbox list + detail dialog (no realtime)
// Requires shadcn/ui: card, table, button, input, textarea, dialog, select, label, tabs, badge (optional)

import { useMemo, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Mail, Reply, Trash2 } from "lucide-react";

// -------- Types & Mock Data --------
export type Role = "STUDENT" | "LECTURER" | "FACULTY" | "ADMIN";
export type MsgStatus = "UNREAD" | "READ" | "SENT";

export type Message = {
  id: number;
  subject: string;
  fromName: string;
  fromEmail: string;
  fromRole: Role;
  toName: string;
  toEmail: string;
  toRole: Role;
  time: string; // ISO string for simplicity
  status: MsgStatus; // for the current admin's POV
  body: string;
};

const initialRows: Message[] = [
  {
    id: 101,
    subject: "Hỏi về hạn đăng ký đề tài",
    fromName: "Nguyễn Văn A",
    fromEmail: "a.nguyen@student.husc.edu.vn",
    fromRole: "STUDENT",
    toName: "Trợ lý khoa CNTT",
    toEmail: "ta.cntt@husc.edu.vn",
    toRole: "FACULTY",
    time: "2025-10-02T08:15:00",
    status: "UNREAD",
    body: "Thầy/cô cho em hỏi hạn cuối đăng ký đề tài NCKH là khi nào ạ? Em cảm ơn!",
  },
  {
    id: 102,
    subject: "Xác nhận lịch bảo vệ",
    fromName: "Trần Thị B",
    fromEmail: "b.tran@husc.edu.vn",
    fromRole: "LECTURER",
    toName: "Quản trị hệ thống",
    toEmail: "admin@husc.edu.vn",
    toRole: "ADMIN",
    time: "2025-10-01T16:42:00",
    status: "READ",
    body: "Xin xác nhận khung thời gian bảo vệ dự kiến tuần sau để tôi sắp xếp lịch giảng dạy.",
  },
  {
    id: 103,
    subject: "Thông tin thêm về hồ sơ đề tài",
    fromName: "Bạn",
    fromEmail: "admin@husc.edu.vn",
    fromRole: "ADMIN",
    toName: "Khoa CNTT",
    toEmail: "cntt@husc.edu.vn",
    toRole: "FACULTY",
    time: "2025-09-30T10:05:00",
    status: "SENT",
    body: "Mình gửi lại checklist hồ sơ, vui lòng xem file đính kèm trong email trước đó nhé.",
  },
];

function StatusBadge({ s }: { s: MsgStatus }) {
  const map: Record<MsgStatus, string> = {
    UNREAD: "bg-blue-100 text-blue-700",
    READ: "bg-gray-100 text-gray-700",
    SENT: "bg-emerald-100 text-emerald-700",
  };
  const label: Record<MsgStatus, string> = {
    UNREAD: "Chưa đọc",
    READ: "Đã đọc",
    SENT: "Đã gửi",
  };
  return <Badge className={map[s]}>{label[s]}</Badge>;
}

export default function MessagesPage() {
  const [rows, setRows] = useState<Message[]>(initialRows);
  const [q, setQ] = useState("");
  const [role, setRole] = useState<Role | "ANY">("ANY");
  const [tab, setTab] = useState<MsgStatus | "ALL">("ALL");
  const [active, setActive] = useState<Message | null>(null);

  const filtered = useMemo(() => {
    let next = [...rows];
    if (tab !== "ALL") next = next.filter((m) => m.status === tab);
    if (role !== "ANY") next = next.filter((m) => m.fromRole === role || m.toRole === role);
    if (q.trim()) {
      const s = q.toLowerCase();
      next = next.filter(
        (m) =>
          m.subject.toLowerCase().includes(s) ||
          m.fromName.toLowerCase().includes(s) ||
          m.toName.toLowerCase().includes(s) ||
          m.body.toLowerCase().includes(s)
      );
    }
    return next;
  }, [rows, q, role, tab]);

  const counts = useMemo(
    () => ({
      ALL: rows.length,
      UNREAD: rows.filter((m) => m.status === "UNREAD").length,
      READ: rows.filter((m) => m.status === "READ").length,
      SENT: rows.filter((m) => m.status === "SENT").length,
    }),
    [rows]
  );

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-md">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Tin nhắn</CardTitle>
            <CardDescription>Danh sách hội thoại nội bộ, đọc nhanh & trả lời ngắn gọn</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm theo người, tiêu đề, nội dung"
              className="max-w-sm"
            />
            <Select value={role} onValueChange={(v) => setRole(v as Role | "ANY")}> 
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Lọc theo vai trò" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ANY">Tất cả vai trò</SelectItem>
                <SelectItem value="STUDENT">Sinh viên</SelectItem>
                <SelectItem value="LECTURER">Giảng viên</SelectItem>
                <SelectItem value="FACULTY">Trợ lý khoa</SelectItem>
                <SelectItem value="ADMIN">Quản trị</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={tab} onValueChange={(v) => setTab(v as any)} className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="ALL">Tất cả ({counts.ALL})</TabsTrigger>
              <TabsTrigger value="UNREAD">Chưa đọc ({counts.UNREAD})</TabsTrigger>
              <TabsTrigger value="READ">Đã đọc ({counts.READ})</TabsTrigger>
              <TabsTrigger value="SENT">Đã gửi ({counts.SENT})</TabsTrigger>
            </TabsList>

            <TabsContent value={tab} className="space-y-4">
              <div className="rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[60px] text-center">#</TableHead>
                      <TableHead>Người gửi → Người nhận</TableHead>
                      <TableHead>Tiêu đề</TableHead>
                      <TableHead>Thời gian</TableHead>
                      <TableHead>Trạng thái</TableHead>
                      <TableHead className="w-[200px]">Hành động</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((m) => (
                      <TableRow key={m.id} className="hover:bg-blue-50/50">
                        <TableCell className="text-center font-medium text-blue-700">{m.id}</TableCell>
                        <TableCell>
                          <div className="text-sm"><span className="font-medium">{m.fromName}</span> → {m.toName}</div>
                          <div className="text-xs text-muted-foreground">{m.fromEmail} → {m.toEmail}</div>
                        </TableCell>
                        <TableCell className="font-medium">{m.subject}</TableCell>
                        <TableCell className="text-sm">{m.time}</TableCell>
                        <TableCell><StatusBadge s={m.status} /></TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => setActive(m)}>
                              <Mail className="mr-1.5 h-4 w-4" /> Mở
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setRows(prev => prev.map(x => x.id === m.id ? { ...x, status: "READ" } : x))}>Đánh dấu đã đọc</Button>
                            <Button size="sm" variant="destructive" onClick={() => setRows(prev => prev.filter(x => x.id !== m.id))}>
                              <Trash2 className="mr-1.5 h-4 w-4" /> Xoá
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Detail & quick reply dialog */}
      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Mail className="h-5 w-5 text-blue-600" />{active?.subject}</DialogTitle>
            <DialogDescription>
              {active && (
                <div className="text-xs text-muted-foreground">
                  Từ: <span className="font-medium">{active.fromName}</span> ({active.fromEmail}) • Đến: <span className="font-medium">{active.toName}</span> ({active.toEmail}) • Lúc: {active.time}
                </div>
              )}
            </DialogDescription>
          </DialogHeader>

          <div className="whitespace-pre-wrap text-sm border rounded-md p-3 bg-muted/40">
            {active?.body}
          </div>

          <QuickReply
            onSend={(text) => {
              if (!active) return;
              // mock send: đẩy 1 bản ghi mới vào danh sách như đã gửi
              const reply: Message = {
                id: Math.max(0, ...rows.map(r => r.id)) + 1,
                subject: `Re: ${active.subject}`,
                fromName: "Bạn",
                fromEmail: "admin@husc.edu.vn",
                fromRole: "ADMIN",
                toName: active.fromName,
                toEmail: active.fromEmail,
                toRole: active.fromRole,
                time: new Date().toISOString(),
                status: "SENT",
                body: text,
              };
              setRows(prev => [reply, ...prev]);
              // đánh dấu đã đọc hội thoại đang mở
              setRows(prev => prev.map(x => x.id === active.id ? { ...x, status: "READ" } : x));
              alert("Đã gửi (mock)");
            }}
          />

          <DialogFooter>
            <Button variant="outline" onClick={() => setActive(null)}>Đóng</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function QuickReply({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <div className="grid gap-2">
      <Label>Trả lời nhanh</Label>
      <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Nhập nội dung trả lời…" rows={4} />
      <div className="flex items-center gap-2">
        <Button onClick={() => { if(text.trim()){ onSend(text); setText(""); } }}>
          <Reply className="mr-1.5 h-4 w-4" /> Gửi
        </Button>
        <Button variant="outline" onClick={() => setText("")}>Xoá</Button>
      </div>
    </div>
  );
}
