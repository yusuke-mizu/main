/**
 * LabourLink - 社労士向け顧客管理システム モックアップ
 * React + TypeScript + TailwindCSS + shadcn/ui スタイル（1ファイル完結）
 */

import { useMemo, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  AlertTriangle,
  Bell,
  Bot,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Filter,
  LayoutDashboard,
  Search,
  Shield,
  ShieldAlert,
  TrendingUp,
  Users,
  Wallet,
  ClipboardList,
  Activity,
  ArrowUpRight,
  Circle,
} from "lucide-react";

// ─── Utility ───────────────────────────────────────────────────────────────

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── shadcn/ui スタイル コンポーネント ─────────────────────────────────────

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

function Button({
  className,
  variant,
  size,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-xl border bg-card text-card-foreground shadow-sm", className)}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col space-y-1.5 p-6 pb-4", className)} {...props} />;
}

function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("font-semibold leading-none tracking-tight", className)} {...props} />;
}

function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "text-foreground",
        high: "border-transparent bg-red-100 text-red-700",
        medium: "border-transparent bg-yellow-100 text-yellow-800",
        low: "border-transparent bg-green-100 text-green-700",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

function Checkbox({
  checked,
  onChange,
  className,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex h-4 w-4 shrink-0 items-center justify-center rounded border border-primary shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        checked ? "bg-primary text-primary-foreground" : "bg-background",
        className
      )}
    >
      {checked && (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-3 w-3">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </button>
  );
}

function Select({
  value,
  onChange,
  options,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "flex h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

// ─── Types & Mock Data ─────────────────────────────────────────────────────

type RiskLevel = "高" | "中" | "低";
type Plan = "スタンダード" | "プレミアム" | "エンタープライズ";
type Page = "dashboard" | "clients" | "detail" | "audit" | "timeline";
type DetailTab = "概要" | "勤怠" | "給与" | "社会保険" | "AI監査";

interface Client {
  id: string;
  name: string;
  contact: string;
  employees: number;
  plan: Plan;
  risk: RiskLevel;
  lastContact: string;
  address: string;
  contractStart: string;
  riskScore: number;
}

interface AuditFinding {
  id: string;
  clientId: string;
  message: string;
  risk: RiskLevel;
  resolved: boolean;
}

interface TimelineEntry {
  id: string;
  clientId: string;
  clientName: string;
  date: string;
  title: string;
  category: string;
}

interface Notification {
  id: string;
  title: string;
  time: string;
  type: "alert" | "info" | "task";
}

interface ScheduleItem {
  id: string;
  date: string;
  title: string;
  client: string;
  type: string;
}

const CLIENTS: Client[] = [
  { id: "1", name: "株式会社テクノソリューション", contact: "田中 太郎", employees: 85, plan: "プレミアム", risk: "高", lastContact: "2026/08/01", address: "東京都渋谷区神南1-2-3", contractStart: "2023/04/01", riskScore: 87 },
  { id: "2", name: "有限会社さくら工業", contact: "佐藤 花子", employees: 32, plan: "スタンダード", risk: "中", lastContact: "2026/07/28", address: "大阪府大阪市北区梅田2-4-1", contractStart: "2022/10/15", riskScore: 62 },
  { id: "3", name: "合同会社グリーンライフ", contact: "鈴木 一郎", employees: 12, plan: "スタンダード", risk: "低", lastContact: "2026/08/03", address: "神奈川県横浜市西区みなとみらい3-5-1", contractStart: "2024/01/20", riskScore: 28 },
  { id: "4", name: "株式会社フューチャーワークス", contact: "高橋 美咲", employees: 156, plan: "エンタープライズ", risk: "高", lastContact: "2026/07/25", address: "東京都港区六本木6-10-1", contractStart: "2021/06/01", riskScore: 91 },
  { id: "5", name: "株式会社アトリエデザイン", contact: "伊藤 健太", employees: 24, plan: "スタンダード", risk: "低", lastContact: "2026/08/02", address: "東京都目黒区中目黒1-1-1", contractStart: "2023/08/10", riskScore: 22 },
  { id: "6", name: "株式会社ロジスティクスPro", contact: "渡辺 直樹", employees: 210, plan: "エンタープライズ", risk: "中", lastContact: "2026/07/30", address: "愛知県名古屋市中村区名駅4-7-1", contractStart: "2020/03/01", riskScore: 55 },
  { id: "7", name: "医療法人社団 健和会", contact: "中村 由美", employees: 68, plan: "プレミアム", risk: "中", lastContact: "2026/07/20", address: "福岡県福岡市博多区博多駅前2-1-1", contractStart: "2022/05/01", riskScore: 48 },
  { id: "8", name: "株式会社ネクストイノベーション", contact: "小林 翔", employees: 45, plan: "プレミアム", risk: "高", lastContact: "2026/07/15", address: "東京都千代田区丸の内1-1-1", contractStart: "2023/11/01", riskScore: 78 },
  { id: "9", name: "有限会社山田製作所", contact: "山田 誠", employees: 18, plan: "スタンダード", risk: "低", lastContact: "2026/08/03", address: "埼玉県川越市脇田町10-5", contractStart: "2024/03/15", riskScore: 18 },
  { id: "10", name: "株式会社クラウドサービス", contact: "加藤 愛", employees: 92, plan: "プレミアム", risk: "中", lastContact: "2026/07/29", address: "東京都新宿区西新宿2-8-1", contractStart: "2022/09/01", riskScore: 58 },
];

const AUDIT_FINDINGS: AuditFinding[] = [
  { id: "a1", clientId: "1", message: "36協定未更新の可能性があります", risk: "高", resolved: false },
  { id: "a2", clientId: "1", message: "残業時間が増加傾向です", risk: "中", resolved: false },
  { id: "a3", clientId: "4", message: "離職率が過去6か月平均を上回っています", risk: "高", resolved: false },
  { id: "a4", clientId: "4", message: "有給取得率が低下しています", risk: "中", resolved: true },
  { id: "a5", clientId: "8", message: "就業規則の改定から2年が経過しています", risk: "中", resolved: false },
  { id: "a6", clientId: "2", message: "社会保険料の算定基礎届の期限が近づいています", risk: "低", resolved: false },
  { id: "a7", clientId: "6", message: "労働時間の適正管理に関する改善勧告リスク", risk: "高", resolved: false },
  { id: "a8", clientId: "3", message: "育児・介護休業規程の整備を推奨します", risk: "低", resolved: true },
];

const TIMELINE: TimelineEntry[] = [
  { id: "t1", clientId: "1", clientName: "株式会社テクノソリューション", date: "2026/08/03", title: "給与規程確認", category: "給与" },
  { id: "t2", clientId: "4", clientName: "株式会社フューチャーワークス", date: "2026/07/22", title: "就業規則レビュー", category: "規程" },
  { id: "t3", clientId: "2", clientName: "有限会社さくら工業", date: "2026/07/10", title: "助成金相談", category: "助成金" },
  { id: "t4", clientId: "6", clientName: "株式会社ロジスティクスPro", date: "2026/07/05", title: "36協定更新手続き", category: "労務" },
  { id: "t5", clientId: "7", clientName: "医療法人社団 健和会", date: "2026/06/28", title: "社会保険料改定対応", category: "社保" },
  { id: "t6", clientId: "8", clientName: "株式会社ネクストイノベーション", date: "2026/06/15", title: "残業時間分析レポート提出", category: "勤怠" },
  { id: "t7", clientId: "3", clientName: "合同会社グリーンライフ", date: "2026/06/01", title: "新規顧問契約締結", category: "契約" },
  { id: "t8", clientId: "5", clientName: "株式会社アトリエデザイン", date: "2026/05/20", title: "労務監査実施", category: "監査" },
];

const NOTIFICATIONS: Notification[] = [
  { id: "n1", title: "株式会社テクノソリューション - 36協定の更新期限が近づいています", time: "2時間前", type: "alert" },
  { id: "n2", title: "株式会社フューチャーワークス - 新入社員の社会保険加入手続きが必要です", time: "5時間前", type: "task" },
  { id: "n3", title: "算定基礎届の提出期限（9月1日）をリマインドしました", time: "1日前", type: "info" },
  { id: "n4", title: "株式会社ネクストイノベーション - AI監査で高リスク指摘が検出されました", time: "1日前", type: "alert" },
  { id: "n5", title: "有限会社さくら工業 - 助成金申請書類が承認されました", time: "2日前", type: "info" },
];

const SCHEDULE: ScheduleItem[] = [
  { id: "s1", date: "08/06", title: "就業規則改定打合せ", client: "株式会社テクノソリューション", type: "面談" },
  { id: "s2", date: "08/08", title: "算定基礎届作成", client: "株式会社ロジスティクスPro", type: "事務" },
  { id: "s3", date: "08/12", title: "労務監査報告", client: "株式会社フューチャーワークス", type: "報告" },
  { id: "s4", date: "08/15", title: "助成金申請サポート", client: "有限会社さくら工業", type: "支援" },
  { id: "s5", date: "08/20", title: "定期顧問訪問", client: "医療法人社団 健和会", type: "訪問" },
];

// ─── Helpers ───────────────────────────────────────────────────────────────

function riskBadgeVariant(risk: RiskLevel): "high" | "medium" | "low" {
  return risk === "高" ? "high" : risk === "中" ? "medium" : "low";
}

function riskColor(risk: RiskLevel) {
  return risk === "高" ? "text-red-600" : risk === "中" ? "text-yellow-600" : "text-green-600";
}

// ─── Layout Components ─────────────────────────────────────────────────────

function Sidebar({
  current,
  onNavigate,
}: {
  current: Page;
  onNavigate: (p: Page) => void;
}) {
  const items: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "ダッシュボード", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "clients", label: "顧問先一覧", icon: <Building2 className="h-4 w-4" /> },
    { id: "audit", label: "AI監査", icon: <Bot className="h-4 w-4" /> },
    { id: "timeline", label: "タイムライン", icon: <Clock className="h-4 w-4" /> },
  ];

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-white lg:block">
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Shield className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-bold tracking-tight">LabourLink</p>
          <p className="text-[10px] text-muted-foreground">社労士向け顧客管理</p>
        </div>
      </div>
      <nav className="space-y-1 p-4">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              current === item.id
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>
      <div className="mx-4 mt-4 rounded-xl border bg-gradient-to-br from-blue-50 to-white p-4">
        <div className="flex items-center gap-2 text-primary">
          <Bot className="h-4 w-4" />
          <span className="text-xs font-semibold">AI アシスタント</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          労務リスクを自動検知し、優先対応をサポートします。
        </p>
      </div>
    </aside>
  );
}

function MobileNav({ current, onNavigate }: { current: Page; onNavigate: (p: Page) => void }) {
  const items: { id: Page; icon: React.ReactNode; label: string }[] = [
    { id: "dashboard", icon: <LayoutDashboard className="h-5 w-5" />, label: "ホーム" },
    { id: "clients", icon: <Building2 className="h-5 w-5" />, label: "顧問先" },
    { id: "audit", icon: <Bot className="h-5 w-5" />, label: "AI監査" },
    { id: "timeline", icon: <Clock className="h-5 w-5" />, label: "履歴" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white lg:hidden">
      <div className="flex justify-around py-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex flex-col items-center gap-0.5 px-3 py-1 text-[10px]",
              current === item.id ? "text-primary" : "text-muted-foreground"
            )}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-white px-4 sm:px-6">
      <div>
        <h1 className="text-lg font-bold sm:text-xl">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground sm:text-sm">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </Button>
        <div className="flex items-center gap-2 rounded-full border px-2 py-1 sm:px-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
            山
          </div>
          <span className="hidden text-sm font-medium sm:inline">山田 社労士</span>
        </div>
      </div>
    </header>
  );
}

function StatCard({
  label,
  value,
  icon,
  accent,
  trend,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  accent?: string;
  trend?: string;
}) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className={cn("mt-1 text-2xl font-bold sm:text-3xl", accent)}>{value}</p>
            {trend && (
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3" />
                {trend}
              </p>
            )}
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Page: Dashboard ─────────────────────────────────────────────────────────

function DashboardPage({ onNavigate }: { onNavigate: (p: Page, clientId?: string) => void }) {
  const riskRanking = useMemo(
    () => [...CLIENTS].sort((a, b) => b.riskScore - a.riskScore).slice(0, 5),
    []
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="顧問先数" value="48社" icon={<Building2 className="h-5 w-5" />} trend="前月比 +2社" />
        <StatCard label="要対応企業" value="7社" icon={<AlertTriangle className="h-5 w-5" />} accent="text-yellow-600" />
        <StatCard label="高リスク企業" value="3社" icon={<ShieldAlert className="h-5 w-5" />} accent="text-red-600" />
        <StatCard label="今月対応タスク" value="23件" icon={<ClipboardList className="h-5 w-5" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 労務リスクランキング */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="h-4 w-4 text-primary" />
              労務リスクランキング
            </CardTitle>
            <CardDescription>リスクスコアが高い顧問先</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {riskRanking.map((c, i) => (
              <button
                key={c.id}
                onClick={() => onNavigate("detail", c.id)}
                className="flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent/50"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-bold">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.employees}名 · {c.plan}</p>
                </div>
                <div className="text-right">
                  <p className={cn("text-sm font-bold", riskColor(c.risk))}>{c.riskScore}</p>
                  <Badge variant={riskBadgeVariant(c.risk)} className="mt-0.5">
                    {c.risk}
                  </Badge>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* 最新通知 */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="h-4 w-4 text-primary" />
              最新通知
            </CardTitle>
            <CardDescription>直近のアラートとお知らせ</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {NOTIFICATIONS.map((n) => (
              <div key={n.id} className="flex gap-3 rounded-lg border p-3">
                <div
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    n.type === "alert" ? "bg-red-100 text-red-600" : n.type === "task" ? "bg-yellow-100 text-yellow-700" : "bg-blue-100 text-blue-600"
                  )}
                >
                  {n.type === "alert" ? <AlertTriangle className="h-4 w-4" /> : n.type === "task" ? <ClipboardList className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
                </div>
                <div className="min-w-0">
                  <p className="text-sm leading-snug">{n.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{n.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* 今月の対応予定 */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Calendar className="h-4 w-4 text-primary" />
              今月の対応予定
            </CardTitle>
            <CardDescription>2026年8月のスケジュール</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {SCHEDULE.map((s) => (
              <div key={s.id} className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <span className="text-[10px] font-medium">8月</span>
                  <span className="text-sm font-bold">{s.date.split("/")[1]}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{s.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{s.client}</p>
                </div>
                <Badge variant="secondary">{s.type}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ─── Page: Client List ─────────────────────────────────────────────────────

function ClientListPage({ onNavigate }: { onNavigate: (p: Page, clientId?: string) => void }) {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("all");
  const [employeeFilter, setEmployeeFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");

  const filtered = useMemo(() => {
    return CLIENTS.filter((c) => {
      if (search && !c.name.includes(search) && !c.contact.includes(search)) return false;
      if (riskFilter !== "all" && c.risk !== riskFilter) return false;
      if (employeeFilter === "small" && c.employees >= 50) return false;
      if (employeeFilter === "medium" && (c.employees < 50 || c.employees >= 100)) return false;
      if (employeeFilter === "large" && c.employees < 100) return false;
      if (planFilter !== "all" && c.plan !== planFilter) return false;
      return true;
    });
  }, [search, riskFilter, employeeFilter, planFilter]);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="会社名・担当者名で検索..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="hidden h-4 w-4 text-muted-foreground sm:block" />
              <Select
                value={riskFilter}
                onChange={setRiskFilter}
                options={[
                  { value: "all", label: "リスク: すべて" },
                  { value: "高", label: "高" },
                  { value: "中", label: "中" },
                  { value: "低", label: "低" },
                ]}
              />
              <Select
                value={employeeFilter}
                onChange={setEmployeeFilter}
                options={[
                  { value: "all", label: "従業員数: すべて" },
                  { value: "small", label: "〜49名" },
                  { value: "medium", label: "50〜99名" },
                  { value: "large", label: "100名以上" },
                ]}
              />
              <Select
                value={planFilter}
                onChange={setPlanFilter}
                options={[
                  { value: "all", label: "プラン: すべて" },
                  { value: "スタンダード", label: "スタンダード" },
                  { value: "プレミアム", label: "プレミアム" },
                  { value: "エンタープライズ", label: "エンタープライズ" },
                ]}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/40">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">会社名</th>
                  <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground sm:table-cell">担当者</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">従業員数</th>
                  <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell">契約プラン</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">リスク</th>
                  <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground lg:table-cell">最終対応日</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-3">
                      <button
                        onClick={() => onNavigate("detail", c.id)}
                        className="font-medium text-primary hover:underline"
                      >
                        {c.name}
                      </button>
                    </td>
                    <td className="hidden px-4 py-3 sm:table-cell">{c.contact}</td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-muted-foreground" />
                        {c.employees}名
                      </span>
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell">
                      <Badge variant="secondary">{c.plan}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={riskBadgeVariant(c.risk)}>{c.risk}</Badge>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">{c.lastContact}</td>
                    <td className="px-4 py-3">
                      <Button variant="ghost" size="icon" onClick={() => onNavigate("detail", c.id)}>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">該当する顧問先が見つかりません</div>
          )}
        </CardContent>
      </Card>
      <p className="text-xs text-muted-foreground">{filtered.length}件表示 / 全{CLIENTS.length}件</p>
    </div>
  );
}

// ─── Page: Client Detail ───────────────────────────────────────────────────

function ClientDetailPage({
  clientId,
  onNavigate,
  initialTab,
}: {
  clientId: string;
  onNavigate: (p: Page, clientId?: string) => void;
  initialTab?: DetailTab;
}) {
  const client = CLIENTS.find((c) => c.id === clientId)!;
  const [tab, setTab] = useState<DetailTab>(initialTab ?? "概要");
  const clientTimeline = TIMELINE.filter((t) => t.clientId === clientId);
  const clientFindings = AUDIT_FINDINGS.filter((a) => a.clientId === clientId);

  const tabs: DetailTab[] = ["概要", "勤怠", "給与", "社会保険", "AI監査"];

  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" onClick={() => onNavigate("clients")} className="-ml-2">
        ← 顧問先一覧に戻る
      </Button>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Building2 className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold">{client.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">担当: {client.contact}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant={riskBadgeVariant(client.risk)}>リスク: {client.risk}</Badge>
                  <Badge variant="secondary">{client.plan}</Badge>
                </div>
              </div>
            </div>
            <Button onClick={() => onNavigate("audit")}>
              <Bot className="h-4 w-4" />
              AI監査を実行
            </Button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "従業員数", value: `${client.employees}名`, icon: <Users className="h-4 w-4" /> },
              { label: "所在地", value: client.address, icon: <Building2 className="h-4 w-4" /> },
              { label: "契約開始日", value: client.contractStart, icon: <Calendar className="h-4 w-4" /> },
              { label: "最終対応日", value: client.lastContact, icon: <Clock className="h-4 w-4" /> },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border bg-muted/20 p-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  {item.icon}
                  <span className="text-xs font-medium">{item.label}</span>
                </div>
                <p className="mt-2 text-sm font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b pb-px">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "shrink-0 rounded-t-lg px-4 py-2.5 text-sm font-medium transition-colors",
              tab === t
                ? "border-b-2 border-primary bg-primary/5 text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "概要" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">最近の対応履歴</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {clientTimeline.length > 0 ? (
                clientTimeline.map((t) => (
                  <div key={t.id} className="flex items-center gap-3 rounded-lg border p-3">
                    <div className="text-xs font-medium text-muted-foreground">{t.date}</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{t.title}</p>
                      <Badge variant="outline" className="mt-1">{t.category}</Badge>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">対応履歴がありません</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">リスクサマリー</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="relative flex h-24 w-24 items-center justify-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={client.risk === "高" ? "#ef4444" : client.risk === "中" ? "#eab308" : "#22c55e"}
                      strokeWidth="8"
                      strokeDasharray={`${client.riskScore * 2.51} 251`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className={cn("absolute text-xl font-bold", riskColor(client.risk))}>
                    {client.riskScore}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm">AI分析による総合リスクスコア</p>
                  <Badge variant={riskBadgeVariant(client.risk)}>リスクレベル: {client.risk}</Badge>
                  {clientFindings.filter((f) => !f.resolved).length > 0 && (
                    <p className="text-xs text-muted-foreground">
                      未対応の指摘: {clientFindings.filter((f) => !f.resolved).length}件
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {tab === "勤怠" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">勤怠サマリー</CardTitle>
            <CardDescription>直近3か月の勤怠データ（モック）</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "平均残業時間", value: "18.4h/月", status: "注意" },
                { label: "有給取得率", value: "62.3%", status: "要改善" },
                { label: "遅刻・早退", value: "2.1%", status: "良好" },
              ].map((m) => (
                <div key={m.label} className="rounded-lg border p-4">
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                  <p className="mt-1 text-2xl font-bold">{m.value}</p>
                  <Badge variant={m.status === "良好" ? "low" : m.status === "注意" ? "medium" : "high"} className="mt-2">
                    {m.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {tab === "給与" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">給与情報</CardTitle>
            <CardDescription>給与規程・賞与体系（モック）</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "給与規程", status: "最新版", date: "2025/04/01" },
              { label: "賞与規程", status: "確認必要", date: "2023/06/01" },
              { label: "退職金規程", status: "整備済", date: "2024/01/01" },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{r.label}</p>
                    <p className="text-xs text-muted-foreground">最終更新: {r.date}</p>
                  </div>
                </div>
                <Badge variant={r.status === "確認必要" ? "medium" : "low"}>{r.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {tab === "社会保険" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">社会保険</CardTitle>
            <CardDescription>加入状況・届出管理（モック）</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { type: "健康保険", count: client.employees, status: "加入中" },
                { type: "厚生年金", count: client.employees, status: "加入中" },
                { type: "雇用保険", count: client.employees, status: "加入中" },
                { type: "労災保険", count: client.employees, status: "加入中" },
              ].map((ins) => (
                <div key={ins.type} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="text-sm font-medium">{ins.type}</p>
                    <p className="text-xs text-muted-foreground">{ins.count}名加入</p>
                  </div>
                  <Badge variant="low">{ins.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {tab === "AI監査" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bot className="h-4 w-4 text-primary" />
              AI監査結果
            </CardTitle>
            <CardDescription>{client.name} の自動レビュー結果</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {clientFindings.length > 0 ? (
              clientFindings.map((f) => (
                <div key={f.id} className="flex items-start gap-3 rounded-lg border p-4">
                  <Badge variant={riskBadgeVariant(f.risk)}>{f.risk}</Badge>
                  <div className="flex-1">
                    <p className={cn("text-sm", f.resolved && "text-muted-foreground line-through")}>{f.message}</p>
                  </div>
                  {f.resolved && <CheckCircle2 className="h-4 w-4 text-green-600" />}
                </div>
              ))
            ) : (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-green-500" />
                <p className="mt-2 text-sm font-medium">指摘事項はありません</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ─── Page: AI Audit ────────────────────────────────────────────────────────

function AuditPage({
  findings,
  onResolve,
}: {
  findings: AuditFinding[];
  onResolve: (id: string, resolved: boolean) => void;
}) {
  const unresolved = findings.filter((f) => !f.resolved).length;
  const highCount = findings.filter((f) => f.risk === "高" && !f.resolved).length;

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 bg-gradient-to-r from-blue-50 to-white">
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold">AI アシスタント自動レビュー</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                全顧問先の労務データを分析し、リスクを自動検出しました
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="rounded-lg border bg-white px-4 py-2 text-center">
              <p className="text-2xl font-bold text-red-600">{highCount}</p>
              <p className="text-xs text-muted-foreground">高リスク</p>
            </div>
            <div className="rounded-lg border bg-white px-4 py-2 text-center">
              <p className="text-2xl font-bold">{unresolved}</p>
              <p className="text-xs text-muted-foreground">未対応</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {findings.map((f) => {
          const client = CLIENTS.find((c) => c.id === f.clientId);
          return (
            <Card key={f.id} className={cn(f.resolved && "opacity-60")}>
              <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 flex-1">
                  <div
                    className={cn(
                      "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                      f.risk === "高" ? "bg-red-100 text-red-600" : f.risk === "中" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"
                    )}
                  >
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={riskBadgeVariant(f.risk)}>リスク: {f.risk}</Badge>
                      {client && (
                        <span className="text-xs text-muted-foreground">{client.name}</span>
                      )}
                    </div>
                    <p className={cn("mt-1.5 text-sm font-medium", f.resolved && "line-through text-muted-foreground")}>
                      {f.message}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:shrink-0">
                  <label className="flex cursor-pointer items-center gap-2 text-sm">
                    <Checkbox checked={f.resolved} onChange={(v) => onResolve(f.id, v)} />
                    <span className="text-muted-foreground">対応済み</span>
                  </label>
                  {f.resolved && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── Page: Timeline ────────────────────────────────────────────────────────

function TimelinePage({ onNavigate }: { onNavigate: (p: Page, clientId?: string) => void }) {
  const grouped = useMemo(() => {
    const map = new Map<string, TimelineEntry[]>();
    for (const t of TIMELINE) {
      const month = t.date.slice(0, 7);
      if (!map.has(month)) map.set(month, []);
      map.get(month)!.push(t);
    }
    return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock className="h-4 w-4 text-primary" />
            対応履歴タイムライン
          </CardTitle>
          <CardDescription>社労士の顧問先対応記録</CardDescription>
        </CardHeader>
      </Card>

      {grouped.map(([month, entries]) => (
        <div key={month}>
          <div className="mb-4 flex items-center gap-2">
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm font-semibold text-muted-foreground">
              {month.replace("/", "年")}月
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="relative space-y-0 pl-6">
            <div className="absolute bottom-0 left-[11px] top-0 w-px bg-border" />
            {entries.map((t, i) => (
              <div key={t.id} className="relative pb-6">
                <div
                  className={cn(
                    "absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow",
                    i === 0 && "ring-2 ring-primary/20"
                  )}
                >
                  <Circle className="h-2 w-2 fill-current" />
                </div>
                <Card className="ml-4 transition-shadow hover:shadow-md">
                  <CardContent className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-primary">{t.date}</span>
                        <Badge variant="outline">{t.category}</Badge>
                      </div>
                      <p className="mt-1 text-base font-semibold">{t.title}</p>
                      <button
                        onClick={() => onNavigate("detail", t.clientId)}
                        className="mt-1 flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
                      >
                        <Building2 className="h-3.5 w-3.5" />
                        {t.clientName}
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      {t.category === "給与" ? <Wallet className="h-5 w-5 text-primary" /> :
                       t.category === "規程" ? <FileText className="h-5 w-5 text-primary" /> :
                       t.category === "助成金" ? <TrendingUp className="h-5 w-5 text-primary" /> :
                       <ClipboardList className="h-5 w-5 text-primary" />}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");
  const [selectedClientId, setSelectedClientId] = useState<string>("1");
  const [detailTab, setDetailTab] = useState<DetailTab | undefined>();
  const [findings, setFindings] = useState(AUDIT_FINDINGS);

  const navigate = (p: Page, clientId?: string, tab?: DetailTab) => {
    setPage(p);
    if (clientId) setSelectedClientId(clientId);
    setDetailTab(tab);
  };

  const handleResolve = (id: string, resolved: boolean) => {
    setFindings((prev) => prev.map((f) => (f.id === id ? { ...f, resolved } : f)));
  };

  const pageTitles: Record<Page, { title: string; subtitle?: string }> = {
    dashboard: { title: "ダッシュボード", subtitle: "2026年8月5日（火）" },
    clients: { title: "顧問先一覧", subtitle: `${CLIENTS.length}社を管理中` },
    detail: { title: "顧問先詳細", subtitle: CLIENTS.find((c) => c.id === selectedClientId)?.name },
    audit: { title: "AI監査", subtitle: "自動レビュー結果" },
    timeline: { title: "タイムライン", subtitle: "対応履歴" },
  };

  const currentPage = page === "detail" ? "clients" : page;

  return (
    <div className="flex min-h-screen bg-slate-50/80">
      <Sidebar current={currentPage} onNavigate={(p) => navigate(p)} />
      <div className="flex min-h-screen flex-1 flex-col pb-16 lg:pb-0">
        <Header title={pageTitles[page].title} subtitle={pageTitles[page].subtitle} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {page === "dashboard" && <DashboardPage onNavigate={navigate} />}
          {page === "clients" && <ClientListPage onNavigate={navigate} />}
          {page === "detail" && (
            <ClientDetailPage
              clientId={selectedClientId}
              onNavigate={navigate}
              initialTab={detailTab}
            />
          )}
          {page === "audit" && <AuditPage findings={findings} onResolve={handleResolve} />}
          {page === "timeline" && <TimelinePage onNavigate={navigate} />}
        </main>
      </div>
      <MobileNav current={currentPage} onNavigate={(p) => navigate(p)} />
    </div>
  );
}
