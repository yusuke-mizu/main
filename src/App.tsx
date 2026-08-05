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
  LogIn,
  Plus,
  BarChart3,
  ListTodo,
  Mail,
  Lock,
  Eye,
  Sparkles,
  ArrowLeft,
  Download,
  Send,
  UserPlus,
  MapPin,
  Phone,
  Target,
  Lightbulb,
  Scale,
  TrendingDown,
  Briefcase,
  GripVertical,
  Kanban,
  Grid3x3,
  UserCheck,
  Coffee,
  Car,
  PhoneCall,
  PieChart,
  Layers,
  FolderKanban,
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

function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("text-sm font-medium leading-none", className)} {...props} />;
}

// ─── Types & Mock Data ─────────────────────────────────────────────────────

type RiskLevel = "高" | "中" | "低";
type Plan = "スタンダード" | "プレミアム" | "エンタープライズ";
type Page =
  | "login"
  | "dashboard"
  | "clients"
  | "detail"
  | "audit"
  | "audit-detail"
  | "tasks"
  | "task-board"
  | "notifications"
  | "register"
  | "report"
  | "timeline"
  | "team-dashboard"
  | "members"
  | "member-detail"
  | "ai-assistant"
  | "matrix";
type DetailTab = "概要" | "案件・タスク" | "勤怠" | "給与" | "社会保険" | "AI監査";
type TaskStatus = "未着手" | "進行中" | "レビュー待ち" | "完了";
type TaskPriority = "高" | "中" | "低";
type MemberStatus = "対応中" | "外出中" | "会議中" | "離席中";
type Department = "労務1部" | "労務2部" | "社保部" | "総務部";
type ProjectStatus = "進行中" | "完了" | "保留";

interface Client {
  id: string;
  name: string;
  contact: string;
  contactEmail: string;
  contactPhone: string;
  employees: number;
  plan: Plan;
  risk: RiskLevel;
  lastContact: string;
  address: string;
  contractStart: string;
  riskScore: number;
  industry: string;
  corporateNumber: string;
}

interface AuditFinding {
  id: string;
  clientId: string;
  title: string;
  message: string;
  risk: RiskLevel;
  resolved: boolean;
  category: string;
  detectedAt: string;
  description: string;
  recommendation: string;
  legalBasis: string;
  evidence: string[];
  impact: string;
}

interface Task {
  id: string;
  title: string;
  clientId: string;
  projectId: string;
  findingId?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  assigneeId: string;
  assignee: string;
  description: string;
  createdAt: string;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: Department;
  team: string;
  email: string;
  status: MemberStatus;
  avatar: string;
  assignedClientIds: string[];
}

interface Project {
  id: string;
  clientId: string;
  title: string;
  progress: number;
  dueDate: string;
  assigneeId: string;
  status: ProjectStatus;
  description: string;
}

interface MemberActivity {
  id: string;
  memberId: string;
  date: string;
  title: string;
  clientId: string;
  type: string;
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
  body: string;
  time: string;
  type: "alert" | "info" | "task";
  read: boolean;
  clientId?: string;
  findingId?: string;
}

interface ScheduleItem {
  id: string;
  date: string;
  title: string;
  client: string;
  type: string;
}

interface NavParams {
  clientId?: string;
  findingId?: string;
  detailTab?: DetailTab;
  taskId?: string;
  memberId?: string;
  projectId?: string;
}

const CLIENTS: Client[] = [
  { id: "1", name: "株式会社テクノソリューション", contact: "田中 太郎", contactEmail: "tanaka@techno-sol.co.jp", contactPhone: "03-1234-5678", employees: 85, plan: "プレミアム", risk: "高", lastContact: "2026/08/01", address: "東京都渋谷区神南1-2-3", contractStart: "2023/04/01", riskScore: 87, industry: "IT・通信", corporateNumber: "1234567890123" },
  { id: "2", name: "有限会社さくら工業", contact: "佐藤 花子", contactEmail: "sato@sakura-kogyo.jp", contactPhone: "06-9876-5432", employees: 32, plan: "スタンダード", risk: "中", lastContact: "2026/07/28", address: "大阪府大阪市北区梅田2-4-1", contractStart: "2022/10/15", riskScore: 62, industry: "製造業", corporateNumber: "2345678901234" },
  { id: "3", name: "合同会社グリーンライフ", contact: "鈴木 一郎", contactEmail: "suzuki@green-life.jp", contactPhone: "045-111-2222", employees: 12, plan: "スタンダード", risk: "低", lastContact: "2026/08/03", address: "神奈川県横浜市西区みなとみらい3-5-1", contractStart: "2024/01/20", riskScore: 28, industry: "サービス業", corporateNumber: "3456789012345" },
  { id: "4", name: "株式会社フューチャーワークス", contact: "高橋 美咲", contactEmail: "takahashi@future-works.co.jp", contactPhone: "03-5555-6666", employees: 156, plan: "エンタープライズ", risk: "高", lastContact: "2026/07/25", address: "東京都港区六本木6-10-1", contractStart: "2021/06/01", riskScore: 91, industry: "IT・通信", corporateNumber: "4567890123456" },
  { id: "5", name: "株式会社アトリエデザイン", contact: "伊藤 健太", contactEmail: "ito@atelier-design.jp", contactPhone: "03-7777-8888", employees: 24, plan: "スタンダード", risk: "低", lastContact: "2026/08/02", address: "東京都目黒区中目黒1-1-1", contractStart: "2023/08/10", riskScore: 22, industry: "デザイン", corporateNumber: "5678901234567" },
  { id: "6", name: "株式会社ロジスティクスPro", contact: "渡辺 直樹", contactEmail: "watanabe@logistics-pro.co.jp", contactPhone: "052-333-4444", employees: 210, plan: "エンタープライズ", risk: "中", lastContact: "2026/07/30", address: "愛知県名古屋市中村区名駅4-7-1", contractStart: "2020/03/01", riskScore: 55, industry: "物流", corporateNumber: "6789012345678" },
  { id: "7", name: "医療法人社団 健和会", contact: "中村 由美", contactEmail: "nakamura@kenwa.or.jp", contactPhone: "092-555-6666", employees: 68, plan: "プレミアム", risk: "中", lastContact: "2026/07/20", address: "福岡県福岡市博多区博多駅前2-1-1", contractStart: "2022/05/01", riskScore: 48, industry: "医療", corporateNumber: "7890123456789" },
  { id: "8", name: "株式会社ネクストイノベーション", contact: "小林 翔", contactEmail: "kobayashi@next-inno.co.jp", contactPhone: "03-9999-0000", employees: 45, plan: "プレミアム", risk: "高", lastContact: "2026/07/15", address: "東京都千代田区丸の内1-1-1", contractStart: "2023/11/01", riskScore: 78, industry: "IT・通信", corporateNumber: "8901234567890" },
  { id: "9", name: "有限会社山田製作所", contact: "山田 誠", contactEmail: "yamada@yamada-mfg.jp", contactPhone: "049-222-3333", employees: 18, plan: "スタンダード", risk: "低", lastContact: "2026/08/03", address: "埼玉県川越市脇田町10-5", contractStart: "2024/03/15", riskScore: 18, industry: "製造業", corporateNumber: "9012345678901" },
  { id: "10", name: "株式会社クラウドサービス", contact: "加藤 愛", contactEmail: "kato@cloud-svc.co.jp", contactPhone: "03-4444-5555", employees: 92, plan: "プレミアム", risk: "中", lastContact: "2026/07/29", address: "東京都新宿区西新宿2-8-1", contractStart: "2022/09/01", riskScore: 58, industry: "IT・通信", corporateNumber: "0123456789012" },
];

const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: "a1", clientId: "1", title: "36協定未更新", message: "36協定未更新の可能性があります", risk: "高", resolved: false,
    category: "労働時間", detectedAt: "2026/08/04", legalBasis: "労働基準法第32条の4",
    description: "最終更新から3年が経過しており、業務内容・従業員数の変更が確認されています。最新の就業状況に即した36協定への更新が必要です。",
    recommendation: "36協定の更新手続きを開始し、労働基準監督署への届出を行ってください。残業上限時間の見直しも合わせて検討することを推奨します。",
    evidence: ["最終更新日: 2023/03/15", "従業員数: 85名（更新時72名）", "月平均残業: 28.4時間"],
    impact: "労基署の立入検査時に指摘を受ける可能性が高く、過労死ライン超過者への対応義務が発生する恐れがあります。",
  },
  {
    id: "a2", clientId: "1", title: "残業時間増加傾向", message: "残業時間が増加傾向です", risk: "中", resolved: false,
    category: "勤怠管理", detectedAt: "2026/08/03", legalBasis: "労働基準法第36条",
    description: "過去6か月で平均残業時間が22.1時間から28.4時間へ27%増加。特に開発部門で45時間超の月が3か月連続しています。",
    recommendation: "残業時間の上限管理を強化し、36協定の特別条項の適用状況を確認してください。",
    evidence: ["6か月前平均: 22.1h", "現在平均: 28.4h", "45h超過者: 8名"],
    impact: "36協定の上限超過リスク。メンタルヘルス不調者の増加も懸念されます。",
  },
  {
    id: "a3", clientId: "4", title: "離職率上昇", message: "離職率が過去6か月平均を上回っています", risk: "高", resolved: false,
    category: "人事", detectedAt: "2026/08/02", legalBasis: "労働契約法第16条",
    description: "直近6か月の離職率が12.8%（業界平均7.2%）。入社1年以内の離職が全体の45%を占めています。",
    recommendation: "離職理由の分析面談を実施し、就業規則・評価制度の見直しを検討してください。",
    evidence: ["離職率: 12.8%", "業界平均: 7.2%", "入社1年以内離職: 45%"],
    impact: "採用コスト増加、業務継続性の低下、残存社員の負担増加が予想されます。",
  },
  {
    id: "a4", clientId: "4", title: "有給取得率低下", message: "有給取得率が低下しています", risk: "中", resolved: true,
    category: "休暇管理", detectedAt: "2026/07/28", legalBasis: "労働基準法第39条",
    description: "有給取得率が58.2%から52.1%に低下。5日未満取得者が23名存在します。",
    recommendation: "計画的付与制度の導入、取得促進日の設定を推奨します。",
    evidence: ["取得率: 52.1%", "5日未満: 23名", "未消化日数平均: 12.3日"],
    impact: "年5日取得義務（2020年施行）への対応が必要です。",
  },
  {
    id: "a5", clientId: "8", title: "就業規則改定期限", message: "就業規則の改定から2年が経過しています", risk: "中", resolved: false,
    category: "規程管理", detectedAt: "2026/07/30", legalBasis: "労働基準法第89条",
    description: "就業規則の最終改定から2年3か月経過。テレワーク規定、ハラスメント防止規定の整備が未完了です。",
    recommendation: "最新の法改正を反映した就業規則の改定と、労働基準監督署への届出を行ってください。",
    evidence: ["最終改定: 2024/05/01", "未整備: テレワーク規定", "未整備: ハラスメント防止"],
    impact: "法改正対応の遅れにより、トラブル発生時の対応が不十分になる可能性があります。",
  },
  {
    id: "a6", clientId: "2", title: "算定基礎届期限", message: "社会保険料の算定基礎届の期限が近づいています", risk: "低", resolved: false,
    category: "社会保険", detectedAt: "2026/08/01", legalBasis: "健康保険法第41条",
    description: "2026年度算定基礎届の提出期限（9月1日）まで27日。4月改定分の届出が未完了です。",
    recommendation: "4月〜6月の給与データを基に算定基礎届を作成し、年金事務所へ提出してください。",
    evidence: ["提出期限: 2026/09/01", "対象者: 32名", "未作成: 4月改定分"],
    impact: "期限超過により延滞加算金が発生する可能性があります。",
  },
  {
    id: "a7", clientId: "6", title: "労働時間管理不備", message: "労働時間の適正管理に関する改善勧告リスク", risk: "高", resolved: false,
    category: "労働時間", detectedAt: "2026/08/04", legalBasis: "労働基準法第107条",
    description: "タイムカードと実態の乖離が15%以上の従業員が12名。未記録残業の疑いがあります。",
    recommendation: "勤怠管理システムの運用見直し、全従業員への時間外労働の事前申請義務化を実施してください。",
    evidence: ["乖離率15%超: 12名", "未記録疑い: 平均8.2h/月", "管理監督者: 18名"],
    impact: "改善命令・刑事罰の対象となる可能性があります。",
  },
  {
    id: "a8", clientId: "3", title: "育児介護規程", message: "育児・介護休業規程の整備を推奨します", risk: "低", resolved: true,
    category: "規程管理", detectedAt: "2026/07/20", legalBasis: "育児・介護休業法第2条",
    description: "育児・介護休業規程が就業規則に明記されていません。",
    recommendation: "育児・介護休業規程を整備し、就業規則に組み込んでください。",
    evidence: ["規程: 未整備", "対象従業員: 12名", "育児休業取得者: 1名/年"],
    impact: "法定义務の不備。助成金申請の要件を満たせません。",
  },
];

const MEMBERS: TeamMember[] = [
  { id: "m1", name: "山田 太郎", role: "代表社労士", department: "労務1部", team: "Aチーム", email: "yamada@labourlink.jp", status: "対応中", avatar: "山", assignedClientIds: ["1", "2", "4", "8"] },
  { id: "m2", name: "佐藤 美咲", role: "社労士", department: "労務1部", team: "Aチーム", email: "sato@labourlink.jp", status: "会議中", avatar: "佐", assignedClientIds: ["3", "5", "9"] },
  { id: "m3", name: "鈴木 健一", role: "社労士", department: "労務2部", team: "Bチーム", email: "suzuki@labourlink.jp", status: "対応中", avatar: "鈴", assignedClientIds: ["6", "10"] },
  { id: "m4", name: "田中 由美", role: "社保担当", department: "社保部", team: "Cチーム", email: "tanaka@labourlink.jp", status: "外出中", avatar: "田", assignedClientIds: ["2", "6", "7"] },
  { id: "m5", name: "高橋 翔", role: "アシスタント", department: "総務部", team: "Aチーム", email: "takahashi@labourlink.jp", status: "対応中", avatar: "高", assignedClientIds: ["1", "4", "5"] },
  { id: "m6", name: "伊藤 花子", role: "社労士", department: "労務2部", team: "Bチーム", email: "ito@labourlink.jp", status: "離席中", avatar: "伊", assignedClientIds: ["7", "8", "10"] },
];

const PROJECTS: Project[] = [
  { id: "p1", clientId: "1", title: "就業規則改定", progress: 65, dueDate: "2026/08/20", assigneeId: "m1", status: "進行中", description: "36協定更新に伴う就業規則の全面改定" },
  { id: "p2", clientId: "1", title: "残業時間改善プロジェクト", progress: 30, dueDate: "2026/09/15", assigneeId: "m5", status: "進行中", description: "残業時間削減のための運用改善" },
  { id: "p3", clientId: "2", title: "助成金申請", progress: 90, dueDate: "2026/08/10", assigneeId: "m4", status: "進行中", description: "キャリアアップ助成金の申請支援" },
  { id: "p4", clientId: "2", title: "算定基礎届対応", progress: 20, dueDate: "2026/08/28", assigneeId: "m4", status: "進行中", description: "2026年度算定基礎届の作成・提出" },
  { id: "p5", clientId: "4", title: "離職率改善コンサル", progress: 15, dueDate: "2026/09/30", assigneeId: "m1", status: "進行中", description: "離職率改善のための制度設計支援" },
  { id: "p6", clientId: "4", title: "新規入社対応", progress: 75, dueDate: "2026/08/15", assigneeId: "m5", status: "進行中", description: "新入社員3名の社保加入・就業規則説明" },
  { id: "p7", clientId: "6", title: "労務監査", progress: 45, dueDate: "2026/08/25", assigneeId: "m3", status: "進行中", description: "年次労務監査の実施と報告" },
  { id: "p8", clientId: "8", title: "就業規則改定", progress: 55, dueDate: "2026/08/30", assigneeId: "m6", status: "進行中", description: "テレワーク・ハラスメント防止規定の追加" },
  { id: "p9", clientId: "7", title: "定期顧問訪問", progress: 100, dueDate: "2026/07/20", assigneeId: "m6", status: "完了", description: "7月定期訪問・労務相談" },
  { id: "p10", clientId: "3", title: "育児介護規程整備", progress: 100, dueDate: "2026/07/15", assigneeId: "m2", status: "完了", description: "育児・介護休業規程の整備" },
];

const TASKS: Task[] = [
  { id: "tk1", title: "36協定更新届出", clientId: "1", projectId: "p1", findingId: "a1", status: "進行中", priority: "高", dueDate: "2026/08/20", assigneeId: "m1", assignee: "山田 太郎", description: "36協定の更新届出書類の作成と労基署への提出", createdAt: "2026/08/04" },
  { id: "tk2", title: "就業規則ドラフト作成", clientId: "1", projectId: "p1", status: "レビュー待ち", priority: "高", dueDate: "2026/08/18", assigneeId: "m5", assignee: "高橋 翔", description: "改定版就業規則のドラフト作成", createdAt: "2026/08/04" },
  { id: "tk3", title: "残業時間分析レポート", clientId: "1", projectId: "p2", findingId: "a2", status: "未着手", priority: "中", dueDate: "2026/08/15", assigneeId: "m5", assignee: "高橋 翔", description: "部門別残業時間の分析と改善提案書", createdAt: "2026/08/04" },
  { id: "tk4", title: "助成金申請書類確認", clientId: "2", projectId: "p3", status: "レビュー待ち", priority: "中", dueDate: "2026/08/10", assigneeId: "m4", assignee: "田中 由美", description: "キャリアアップ助成金の最終確認", createdAt: "2026/07/15" },
  { id: "tk5", title: "算定基礎届作成", clientId: "2", projectId: "p4", findingId: "a6", status: "未着手", priority: "低", dueDate: "2026/08/28", assigneeId: "m4", assignee: "田中 由美", description: "2026年度算定基礎届の作成", createdAt: "2026/08/01" },
  { id: "tk6", title: "離職理由分析面談", clientId: "4", projectId: "p5", findingId: "a3", status: "未着手", priority: "高", dueDate: "2026/08/25", assigneeId: "m1", assignee: "山田 太郎", description: "離職者ヒアリングと分析", createdAt: "2026/08/03" },
  { id: "tk7", title: "新入社員社保加入手続", clientId: "4", projectId: "p6", status: "進行中", priority: "高", dueDate: "2026/08/12", assigneeId: "m5", assignee: "高橋 翔", description: "新入社員3名の社保加入届", createdAt: "2026/08/01" },
  { id: "tk8", title: "勤怠管理改善提案", clientId: "6", projectId: "p7", findingId: "a7", status: "未着手", priority: "高", dueDate: "2026/08/18", assigneeId: "m3", assignee: "鈴木 健一", description: "勤怠管理システムの運用見直し", createdAt: "2026/08/04" },
  { id: "tk9", title: "就業規則改定ドラフト", clientId: "8", projectId: "p8", findingId: "a5", status: "進行中", priority: "中", dueDate: "2026/08/30", assigneeId: "m6", assignee: "伊藤 花子", description: "テレワーク規定を含む就業規則改定", createdAt: "2026/08/01" },
  { id: "tk10", title: "給与計算確認", clientId: "1", projectId: "p1", status: "完了", priority: "中", dueDate: "2026/08/05", assigneeId: "m5", assignee: "高橋 翔", description: "8月分給与計算の確認", createdAt: "2026/08/01" },
  { id: "tk11", title: "社会保険手続き", clientId: "4", projectId: "p6", status: "進行中", priority: "中", dueDate: "2026/08/14", assigneeId: "m4", assignee: "田中 由美", description: "新入社員の社保手続き", createdAt: "2026/08/02" },
  { id: "tk12", title: "定期顧問訪問準備", clientId: "7", projectId: "p9", status: "完了", priority: "低", dueDate: "2026/07/20", assigneeId: "m6", assignee: "伊藤 花子", description: "7月定期訪問資料の準備", createdAt: "2026/07/15" },
  { id: "tk13", title: "労務監査報告書作成", clientId: "6", projectId: "p7", status: "進行中", priority: "高", dueDate: "2026/08/22", assigneeId: "m3", assignee: "鈴木 健一", description: "年次労務監査報告書の作成", createdAt: "2026/08/01" },
  { id: "tk14", title: "有給取得促進策検討", clientId: "4", projectId: "p5", status: "未着手", priority: "中", dueDate: "2026/09/01", assigneeId: "m1", assignee: "山田 太郎", description: "有給取得率改善の施策検討", createdAt: "2026/08/03" },
  { id: "tk15", title: "就業規則説明会", clientId: "3", projectId: "p10", status: "完了", priority: "低", dueDate: "2026/07/10", assigneeId: "m2", assignee: "佐藤 美咲", description: "従業員向け規程説明会", createdAt: "2026/07/01" },
];

const MEMBER_ACTIVITIES: MemberActivity[] = [
  { id: "ma1", memberId: "m1", date: "2026/08/05 10:30", title: "36協定更新打合せ", clientId: "1", type: "面談" },
  { id: "ma2", memberId: "m1", date: "2026/08/04 15:00", title: "離職率分析レポート提出", clientId: "4", type: "報告" },
  { id: "ma3", memberId: "m2", date: "2026/08/05 09:00", title: "就業規則レビュー", clientId: "5", type: "レビュー" },
  { id: "ma4", memberId: "m3", date: "2026/08/04 14:00", title: "労務監査実施", clientId: "6", type: "監査" },
  { id: "ma5", memberId: "m4", date: "2026/08/05 11:00", title: "算定基礎届データ収集", clientId: "2", type: "事務" },
  { id: "ma6", memberId: "m5", date: "2026/08/05 13:30", title: "給与計算確認完了", clientId: "1", type: "確認" },
  { id: "ma7", memberId: "m6", date: "2026/08/03 16:00", title: "就業規則改定草案作成", clientId: "8", type: "作成" },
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
  { id: "n1", title: "36協定の更新期限が近づいています", body: "株式会社テクノソリューションの36協定が3年間未更新です。早急な対応をお願いします。", time: "2時間前", type: "alert", read: false, clientId: "1", findingId: "a1" },
  { id: "n2", title: "新入社員の社会保険加入手続き", body: "株式会社フューチャーワークスに新入社員3名。14日以内の届出が必要です。", time: "5時間前", type: "task", read: false, clientId: "4" },
  { id: "n3", title: "算定基礎届の提出期限リマインド", body: "2026年度算定基礎届の提出期限（9月1日）まで27日です。", time: "1日前", type: "info", read: true },
  { id: "n4", title: "AI監査で高リスク指摘を検出", body: "株式会社ネクストイノベーションで就業規則改定期限の指摘が検出されました。", time: "1日前", type: "alert", read: false, clientId: "8", findingId: "a5" },
  { id: "n5", title: "助成金申請書類が承認されました", body: "有限会社さくら工業のキャリアアップ助成金申請が承認されました。", time: "2日前", type: "info", read: true, clientId: "2" },
  { id: "n6", title: "タスク期限が近づいています", body: "「36協定更新手続き」の期限まで15日です。", time: "3時間前", type: "task", read: false, clientId: "1", findingId: "a1" },
  { id: "n7", title: "離職率上昇アラート", body: "株式会社フューチャーワークスの離職率が業界平均を大幅に上回っています。", time: "6時間前", type: "alert", read: false, clientId: "4", findingId: "a3" },
  { id: "n8", title: "月次レポートが生成されました", body: "7月分の経営者向け労務レポートが自動生成されました。確認してください。", time: "1日前", type: "info", read: true },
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

function taskStatusColor(status: TaskStatus) {
  const map: Record<TaskStatus, string> = {
    "完了": "text-green-600 bg-green-50",
    "進行中": "text-blue-600 bg-blue-50",
    "レビュー待ち": "text-purple-600 bg-purple-50",
    "未着手": "text-gray-600 bg-gray-50",
  };
  return map[status];
}

function memberStatusColor(status: MemberStatus) {
  const map: Record<MemberStatus, string> = {
    "対応中": "bg-green-100 text-green-700",
    "外出中": "bg-blue-100 text-blue-700",
    "会議中": "bg-yellow-100 text-yellow-700",
    "離席中": "bg-gray-100 text-gray-600",
  };
  return map[status];
}

function memberStatusIcon(status: MemberStatus) {
  const map: Record<MemberStatus, React.ReactNode> = {
    "対応中": <UserCheck className="h-3 w-3" />,
    "外出中": <Car className="h-3 w-3" />,
    "会議中": <PhoneCall className="h-3 w-3" />,
    "離席中": <Coffee className="h-3 w-3" />,
  };
  return map[status];
}

function isOverdue(dueDate: string) {
  return dueDate < "2026/08/05";
}

function getMemberStats(memberId: string, tasks: Task[], projects: Project[]) {
  const memberTasks = tasks.filter((t) => t.assigneeId === memberId);
  const done = memberTasks.filter((t) => t.status === "完了").length;
  const inProgress = memberTasks.filter((t) => t.status === "進行中" || t.status === "レビュー待ち").length;
  const memberProjects = projects.filter((p) => p.assigneeId === memberId && p.status === "進行中");
  return {
    totalTasks: memberTasks.length,
    inProgress,
    done,
    completionRate: memberTasks.length ? Math.round((done / memberTasks.length) * 100) : 0,
    activeProjects: memberProjects.length,
  };
}

function SimpleBarChart({ data, label }: { data: { name: string; value: number; color?: string }[]; label?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-3">
      {label && <p className="text-xs font-medium text-muted-foreground">{label}</p>}
      {data.map((d) => (
        <div key={d.name}>
          <div className="flex justify-between text-xs mb-1">
            <span className="truncate max-w-[60%]">{d.name}</span>
            <span className="font-semibold">{d.value}</span>
          </div>
          <div className="h-2.5 rounded-full bg-muted">
            <div className={cn("h-2.5 rounded-full transition-all", d.color ?? "bg-primary")} style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function SimplePieChart({ segments }: { segments: { label: string; value: number; color: string }[] }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
  let cumulative = 0;
  const gradient = segments.map((seg) => {
    const start = (cumulative / total) * 100;
    cumulative += seg.value;
    const end = (cumulative / total) * 100;
    return `${seg.color} ${start}% ${end}%`;
  }).join(", ");

  return (
    <div className="flex items-center gap-6">
      <div className="h-28 w-28 shrink-0 rounded-full" style={{ background: `conic-gradient(${gradient})` }} />
      <div className="space-y-2">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-2 text-xs">
            <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
            <span>{seg.label}</span>
            <span className="font-semibold ml-auto">{seg.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function priorityBadgeVariant(p: TaskPriority): "high" | "medium" | "low" {
  return p === "高" ? "high" : p === "中" ? "medium" : "low";
}

type NavigateFn = (page: Page, params?: NavParams) => void;

interface BreadcrumbItem {
  label: string;
  page?: Page;
  params?: NavParams;
}

function shortClientName(name: string) {
  return name.replace(/株式会社|有限会社|合同会社|医療法人社団 /g, "").trim();
}

function buildBreadcrumbs(
  page: Page,
  navParams: NavParams,
  clients: Client[],
  members: TeamMember[],
  findings: AuditFinding[]
): BreadcrumbItem[] {
  const home: BreadcrumbItem = { label: "ホーム", page: "dashboard" };
  const client = navParams.clientId ? clients.find((c) => c.id === navParams.clientId) : undefined;
  const member = navParams.memberId ? members.find((m) => m.id === navParams.memberId) : undefined;
  const finding = navParams.findingId ? findings.find((f) => f.id === navParams.findingId) : undefined;
  const clientCrumb = client
    ? { label: shortClientName(client.name), page: "detail" as Page, params: { clientId: client.id } }
    : null;

  const trails: Record<Page, BreadcrumbItem[]> = {
    login: [],
    dashboard: [home],
    clients: [home, { label: "顧問先一覧" }],
    detail: [home, { label: "顧問先一覧", page: "clients" }, { label: client?.name ?? "顧問先詳細" }],
    audit: [home, { label: "AI監査" }],
    "audit-detail": clientCrumb
      ? [home, { label: "顧問先一覧", page: "clients" }, clientCrumb, { label: finding?.title ?? "AI監査詳細" }]
      : [home, { label: "AI監査", page: "audit" }, { label: finding?.title ?? "AI監査詳細" }],
    tasks: clientCrumb
      ? [home, { label: "顧問先一覧", page: "clients" }, clientCrumb, { label: "タスク一覧" }]
      : [home, { label: "タスクボード", page: "task-board" }, { label: "タスク一覧" }],
    "task-board": clientCrumb
      ? [home, { label: "顧問先一覧", page: "clients" }, clientCrumb, { label: "タスクボード" }]
      : [home, { label: "タスクボード" }],
    notifications: [home, { label: "通知センター" }],
    register: [home, { label: "顧問先一覧", page: "clients" }, { label: "新規登録" }],
    report: clientCrumb
      ? [home, { label: "顧問先一覧", page: "clients" }, clientCrumb, { label: "経営者レポート" }]
      : [home, { label: "経営者レポート" }],
    timeline: [home, { label: "タイムライン" }],
    "team-dashboard": [home, { label: "チームダッシュボード" }],
    members: [home, { label: "メンバー一覧" }],
    "member-detail": [home, { label: "メンバー一覧", page: "members" }, { label: member?.name ?? "メンバー詳細" }],
    "ai-assistant": [home, { label: "AI業務アシスタント" }],
    matrix: [home, { label: "担当マトリクス" }],
  };

  return trails[page] ?? [home];
}

function PageNavigation({
  page,
  navParams,
  clients,
  members,
  findings,
  onNavigate,
}: {
  page: Page;
  navParams: NavParams;
  clients: Client[];
  members: TeamMember[];
  findings: AuditFinding[];
  onNavigate: NavigateFn;
}) {
  const breadcrumbs = buildBreadcrumbs(page, navParams, clients, members, findings);
  const parent = breadcrumbs.length > 1 ? breadcrumbs[breadcrumbs.length - 2] : null;

  if (page === "dashboard" || page === "login") {
    return (
      <div className="border-b bg-white px-4 py-2 sm:px-6">
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <LayoutDashboard className="h-3.5 w-3.5" />
          <span className="font-medium text-foreground">ホーム</span>
        </nav>
      </div>
    );
  }

  return (
    <div className="border-b bg-white px-4 py-2.5 sm:px-6">
      <div className="flex items-center gap-3">
        {parent?.page && (
          <Button
            variant="outline"
            size="sm"
            className="h-8 shrink-0 gap-1.5 px-2.5"
            onClick={() => onNavigate(parent.page!, parent.params)}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">戻る</span>
          </Button>
        )}
        <nav aria-label="パンくずリスト" className="min-w-0 flex-1">
          <ol className="flex flex-wrap items-center gap-1 text-sm">
            {breadcrumbs.map((crumb, i) => {
              const isLast = i === breadcrumbs.length - 1;
              return (
                <li key={`${crumb.label}-${i}`} className="flex items-center gap-1 min-w-0">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />}
                  {crumb.page && !isLast ? (
                    <button
                      onClick={() => onNavigate(crumb.page!, crumb.params)}
                      className="truncate max-w-[140px] sm:max-w-[200px] text-muted-foreground hover:text-primary hover:underline transition-colors"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className={cn("truncate max-w-[160px] sm:max-w-[240px]", isLast ? "font-medium text-foreground" : "text-muted-foreground")}>
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
}

// ─── Layout Components ─────────────────────────────────────────────────────

function Sidebar({
  current,
  onNavigate,
  unreadCount,
}: {
  current: Page;
  onNavigate: NavigateFn;
  unreadCount: number;
}) {
  const mainItems: { id: Page; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: "dashboard", label: "ダッシュボード", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "clients", label: "顧問先一覧", icon: <Building2 className="h-4 w-4" /> },
    { id: "audit", label: "AI監査", icon: <Bot className="h-4 w-4" /> },
    { id: "report", label: "経営者レポート", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "timeline", label: "タイムライン", icon: <Clock className="h-4 w-4" /> },
    { id: "notifications", label: "通知センター", icon: <Bell className="h-4 w-4" />, badge: unreadCount },
  ];

  const teamItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: "team-dashboard", label: "チームダッシュボード", icon: <PieChart className="h-4 w-4" /> },
    { id: "members", label: "メンバー一覧", icon: <Users className="h-4 w-4" /> },
    { id: "task-board", label: "タスクボード", icon: <Kanban className="h-4 w-4" /> },
    { id: "matrix", label: "担当マトリクス", icon: <Grid3x3 className="h-4 w-4" /> },
    { id: "ai-assistant", label: "AI業務アシスタント", icon: <Sparkles className="h-4 w-4" /> },
  ];

  const subItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: "register", label: "顧問先登録", icon: <UserPlus className="h-4 w-4" /> },
  ];

  const activePage = ["detail", "audit-detail", "member-detail"].includes(current)
    ? (current === "member-detail" ? "members" : "clients")
    : current === "tasks" ? "task-board" : current;

  const navBtn = (item: { id: Page; label: string; icon: React.ReactNode; badge?: number }) => (
    <button
      key={item.id}
      onClick={() => onNavigate(item.id)}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
        activePage === item.id
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      )}
    >
      {item.icon}
      <span className="flex-1 text-left">{item.label}</span>
      {item.badge ? (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">
          {item.badge}
        </span>
      ) : null}
    </button>
  );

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
      <nav className="space-y-1 p-4 max-h-[calc(100vh-8rem)] overflow-y-auto">
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">顧客管理</p>
        {mainItems.map(navBtn)}
        <div className="my-3 h-px bg-border" />
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">チーム管理</p>
        {teamItems.map(navBtn)}
        <div className="my-3 h-px bg-border" />
        {subItems.map((item) => (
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
      <div className="mx-4 mb-4 rounded-xl border bg-gradient-to-br from-blue-50 to-white p-4">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles className="h-4 w-4" />
          <span className="text-xs font-semibold">AI 業務アシスタント</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
          業務漏れ・担当集中を自動検知します。
        </p>
        <Button size="sm" className="mt-3 w-full" onClick={() => onNavigate("ai-assistant")}>
          確認する
        </Button>
      </div>
    </aside>
  );
}

function MobileNav({ current, onNavigate, unreadCount }: { current: Page; onNavigate: NavigateFn; unreadCount: number }) {
  const items: { id: Page; icon: React.ReactNode; label: string; badge?: number }[] = [
    { id: "dashboard", icon: <LayoutDashboard className="h-5 w-5" />, label: "ホーム" },
    { id: "clients", icon: <Building2 className="h-5 w-5" />, label: "顧問先" },
    { id: "task-board", icon: <Kanban className="h-5 w-5" />, label: "タスク" },
    { id: "team-dashboard", icon: <Users className="h-5 w-5" />, label: "チーム" },
    { id: "notifications", icon: <Bell className="h-5 w-5" />, label: "通知", badge: unreadCount },
  ];
  const activePage = ["detail", "audit-detail", "register", "report", "member-detail", "members", "matrix", "ai-assistant", "tasks"].includes(current)
    ? (current === "member-detail" ? "team-dashboard" : current === "detail" ? "clients" : "team-dashboard")
    : current;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white lg:hidden">
      <div className="flex justify-around py-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "relative flex flex-col items-center gap-0.5 px-3 py-1 text-[10px]",
              activePage === item.id ? "text-primary" : "text-muted-foreground"
            )}
          >
            {item.icon}
            {item.label}
            {item.badge ? (
              <span className="absolute -right-0.5 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {item.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Header({
  title,
  subtitle,
  unreadCount,
  onNavigate,
  onLogout,
}: {
  title: string;
  subtitle?: string;
  unreadCount: number;
  onNavigate: NavigateFn;
  onLogout: () => void;
}) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-white px-4 sm:px-6">
      <div>
        <h1 className="text-lg font-bold sm:text-xl">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground sm:text-sm">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <Button variant="ghost" size="icon" className="relative" onClick={() => onNavigate("notifications")}>
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </Button>
        <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => onNavigate("register")}>
          <Plus className="h-4 w-4" />
          顧問先登録
        </Button>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 rounded-full border px-2 py-1 sm:px-3 hover:bg-accent transition-colors"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
            山
          </div>
          <span className="hidden text-sm font-medium sm:inline">山田 社労士</span>
        </button>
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

// ─── Page: Login ───────────────────────────────────────────────────────────

function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("yamada@labourlink.jp");
  const [password, setPassword] = useState("demo1234");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 800);
  };

  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">LabourLink</span>
          </div>
          <div className="mt-16">
            <h2 className="text-3xl font-bold leading-tight text-white">
              社労士の顧問業務を、<br />もっとスマートに。
            </h2>
            <p className="mt-4 max-w-md text-blue-100 leading-relaxed">
              AI監査・リスク管理・タスク自動化で、顧問先48社の労務管理を効率化。
              freee・SmartHR連携にも対応した次世代プラットフォーム。
            </p>
          </div>
        </div>
        <div className="space-y-4">
          {[
            { icon: <Bot className="h-5 w-5" />, text: "AI自動監査で労務リスクを事前検知" },
            { icon: <BarChart3 className="h-5 w-5" />, text: "経営者向けレポートをワンクリック生成" },
            { icon: <ListTodo className="h-5 w-5" />, text: "タスク管理で対応漏れゼロを実現" },
          ].map((f) => (
            <div key={f.text} className="flex items-center gap-3 text-blue-100">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">{f.icon}</div>
              <span className="text-sm">{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-white p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Shield className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold">LabourLink</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold">ログイン</h1>
          <p className="mt-2 text-sm text-muted-foreground">社労士アカウントでサインインしてください</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">メールアドレス</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-9" placeholder="name@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">パスワード</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="pl-9 pr-9" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-muted-foreground">ログイン状態を保持</span>
              </label>
              <button type="button" className="text-primary hover:underline">パスワードを忘れた方</button>
            </div>
            <Button type="submit" className="w-full h-11" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ログイン中...
                </span>
              ) : (
                <><LogIn className="h-4 w-4" />ログイン</>
              )}
            </Button>
          </form>

          <div className="mt-6 rounded-lg border border-dashed border-primary/30 bg-primary/5 p-4">
            <p className="text-xs font-medium text-primary">デモアカウント</p>
            <p className="mt-1 text-xs text-muted-foreground">上記の情報でそのままログインできます</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page: Dashboard ─────────────────────────────────────────────────────────

function DashboardPage({ onNavigate, tasks, clients, notifications: notifs }: { onNavigate: NavigateFn; tasks: Task[]; clients: Client[]; notifications: Notification[] }) {
  const riskRanking = useMemo(
    () => [...clients].sort((a, b) => b.riskScore - a.riskScore).slice(0, 5),
    [clients]
  );

  const pendingTasks = tasks.filter((t) => t.status !== "完了").length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="顧問先数" value="48社" icon={<Building2 className="h-5 w-5" />} trend="前月比 +2社" />
        <StatCard label="要対応企業" value="7社" icon={<AlertTriangle className="h-5 w-5" />} accent="text-yellow-600" />
        <StatCard label="高リスク企業" value="3社" icon={<ShieldAlert className="h-5 w-5" />} accent="text-red-600" />
        <StatCard label="未完了タスク" value={`${pendingTasks}件`} icon={<ClipboardList className="h-5 w-5" />} />
      </div>

      {/* クイックアクション */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "AI監査を確認", desc: "未対応の指摘を確認", icon: <Bot className="h-5 w-5" />, page: "audit" as Page },
          { label: "タスクボード", desc: "カンバンで進捗管理", icon: <Kanban className="h-5 w-5" />, page: "task-board" as Page },
          { label: "チーム管理", desc: "メンバー稼働状況", icon: <Users className="h-5 w-5" />, page: "team-dashboard" as Page },
          { label: "顧問先を登録", desc: "新規顧問先の追加", icon: <UserPlus className="h-5 w-5" />, page: "register" as Page },
          { label: "レポート生成", desc: "経営者向けレポート", icon: <BarChart3 className="h-5 w-5" />, page: "report" as Page },
        ].map((a) => (
          <button key={a.label} onClick={() => onNavigate(a.page)} className="flex items-center gap-3 rounded-xl border bg-white p-4 text-left transition-all hover:border-primary/30 hover:shadow-md">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">{a.icon}</div>
            <div>
              <p className="text-sm font-semibold">{a.label}</p>
              <p className="text-xs text-muted-foreground">{a.desc}</p>
            </div>
          </button>
        ))}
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
                onClick={() => onNavigate("detail", { clientId: c.id })}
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
            {notifs.slice(0, 5).map((n) => (
              <button key={n.id} onClick={() => onNavigate("notifications")} className="flex w-full gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent/50">
                <div
                  className={cn(
                    "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    n.type === "alert" ? "bg-red-100 text-red-600" : n.type === "task" ? "bg-yellow-100 text-yellow-700" : "bg-blue-100 text-blue-600"
                  )}
                >
                  {n.type === "alert" ? <AlertTriangle className="h-4 w-4" /> : n.type === "task" ? <ClipboardList className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
                </div>
                <div className="min-w-0">
                  <p className={cn("text-sm leading-snug", !n.read && "font-semibold")}>{n.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{n.time}</p>
                </div>
                {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-primary mt-1" />}
              </button>
            ))}
            <Button variant="ghost" size="sm" className="w-full" onClick={() => onNavigate("notifications")}>
              すべての通知を見る
            </Button>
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

function ClientListPage({ onNavigate, clients }: { onNavigate: NavigateFn; clients: Client[] }) {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("all");
  const [employeeFilter, setEmployeeFilter] = useState("all");
  const [planFilter, setPlanFilter] = useState("all");

  const filtered = useMemo(() => {
    return clients.filter((c) => {
      if (search && !c.name.includes(search) && !c.contact.includes(search)) return false;
      if (riskFilter !== "all" && c.risk !== riskFilter) return false;
      if (employeeFilter === "small" && c.employees >= 50) return false;
      if (employeeFilter === "medium" && (c.employees < 50 || c.employees >= 100)) return false;
      if (employeeFilter === "large" && c.employees < 100) return false;
      if (planFilter !== "all" && c.plan !== planFilter) return false;
      return true;
    });
  }, [search, riskFilter, employeeFilter, planFilter, clients]);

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
                        onClick={() => onNavigate("detail", { clientId: c.id })}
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
                      <Button variant="ghost" size="icon" onClick={() => onNavigate("detail", { clientId: c.id })}>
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
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{filtered.length}件表示 / 全{CLIENTS.length}件</p>
        <Button onClick={() => onNavigate("register")}>
          <Plus className="h-4 w-4" />
          新規登録
        </Button>
      </div>
    </div>
  );
}

// ─── Page: Client Detail ───────────────────────────────────────────────────

function ClientDetailPage({
  clientId,
  onNavigate,
  initialTab,
  findings,
  clients,
  tasks,
  projects,
  members,
}: {
  clientId: string;
  onNavigate: NavigateFn;
  initialTab?: DetailTab;
  findings: AuditFinding[];
  clients: Client[];
  tasks: Task[];
  projects: Project[];
  members: TeamMember[];
}) {
  const client = clients.find((c) => c.id === clientId)!;
  const [tab, setTab] = useState<DetailTab>(initialTab ?? "概要");
  const clientTimeline = TIMELINE.filter((t) => t.clientId === clientId);
  const clientFindings = findings.filter((a) => a.clientId === clientId);
  const openFindings = clientFindings.filter((f) => !f.resolved);
  const clientProjects = projects.filter((p) => p.clientId === clientId);
  const clientTasks = tasks.filter((t) => t.clientId === clientId);
  const primaryMember = members.find((m) => m.assignedClientIds.includes(clientId));

  const tabs: DetailTab[] = ["概要", "案件・タスク", "勤怠", "給与", "社会保険", "AI監査"];

  return (
    <div className="space-y-4">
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
                  {primaryMember && (
                    <Badge variant="outline" className="gap-1">
                      <UserCheck className="h-3 w-3" />担当: {primaryMember.name}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => onNavigate("audit-detail", { clientId, findingId: openFindings[0]?.id })} disabled={openFindings.length === 0}>
                <Bot className="h-4 w-4" />
                AI監査詳細
              </Button>
              <Button variant="outline" onClick={() => onNavigate("report", { clientId })}>
                <BarChart3 className="h-4 w-4" />
                経営者レポート
              </Button>
              <Button variant="outline" onClick={() => onNavigate("task-board", { clientId })}>
                <Kanban className="h-4 w-4" />
                タスクボード
              </Button>
            </div>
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
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" />{client.contactEmail}</span>
            <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" />{client.contactPhone}</span>
            <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{client.industry}</span>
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

      {tab === "案件・タスク" && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card><CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-primary">{clientProjects.filter((p) => p.status === "進行中").length}</p>
              <p className="text-xs text-muted-foreground mt-1">進行中案件</p>
            </CardContent></Card>
            <Card><CardContent className="p-4 text-center">
              <p className="text-2xl font-bold">{clientTasks.filter((t) => t.status !== "完了").length}</p>
              <p className="text-xs text-muted-foreground mt-1">未完了タスク</p>
            </CardContent></Card>
            <Card><CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-red-600">{clientTasks.filter((t) => isOverdue(t.dueDate) && t.status !== "完了").length}</p>
              <p className="text-xs text-muted-foreground mt-1">期限超過</p>
            </CardContent></Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><FolderKanban className="h-4 w-4 text-primary" />案件一覧</CardTitle>
              <CardDescription>{client.name} に紐づく案件</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {clientProjects.map((p) => {
                const assignee = members.find((m) => m.id === p.assigneeId);
                const projectTasks = clientTasks.filter((t) => t.projectId === p.id);
                return (
                  <div key={p.id} className="rounded-lg border p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold">{p.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{p.description}</p>
                      </div>
                      <Badge variant={p.status === "完了" ? "low" : "secondary"}>{p.status}</Badge>
                    </div>
                    <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Users className="h-3 w-3" />{assignee?.name}</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{p.dueDate}</span>
                      <span className="flex items-center gap-1"><ListTodo className="h-3 w-3" />{projectTasks.length}タスク</span>
                    </div>
                    <div className="mt-2">
                      <div className="flex justify-between text-xs mb-1"><span>進捗</span><span className="font-semibold">{p.progress}%</span></div>
                      <div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${p.progress}%` }} /></div>
                    </div>
                  </div>
                );
              })}
              {clientProjects.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">案件がありません</p>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><ListTodo className="h-4 w-4 text-primary" />関連タスク</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {clientTasks.map((t) => {
                const project = projects.find((p) => p.id === t.projectId);
                return (
                  <button key={t.id} onClick={() => onNavigate("task-board", { clientId, taskId: t.id })} className="flex w-full items-center gap-3 rounded-lg border p-3 text-left hover:bg-accent/50 transition-colors">
                    <Checkbox checked={t.status === "完了"} onChange={() => {}} />
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm font-medium", t.status === "完了" && "line-through text-muted-foreground")}>{t.title}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {project && <Badge variant="outline" className="text-[10px]">{project.title}</Badge>}
                        <span className={cn("text-[10px] rounded-full px-2 py-0.5", taskStatusColor(t.status))}>{t.status}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <Badge variant={priorityBadgeVariant(t.priority)}>{t.priority}</Badge>
                      <p className={cn("text-xs mt-1", isOverdue(t.dueDate) && t.status !== "完了" ? "text-red-600 font-semibold" : "text-muted-foreground")}>{t.dueDate}</p>
                    </div>
                  </button>
                );
              })}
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
            <CardDescription>{client.name} の自動レビュー結果 · 未対応 {openFindings.length}件</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {clientFindings.length > 0 ? (
              clientFindings.map((f) => (
                <button
                  key={f.id}
                  onClick={() => onNavigate("audit-detail", { clientId, findingId: f.id })}
                  className="flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-colors hover:bg-accent/50"
                >
                  <Badge variant={riskBadgeVariant(f.risk)}>{f.risk}</Badge>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{f.title}</p>
                    <p className={cn("mt-0.5 text-xs text-muted-foreground", f.resolved && "line-through")}>{f.message}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="outline">{f.category}</Badge>
                      <span className="text-xs text-muted-foreground">{f.detectedAt}</span>
                    </div>
                  </div>
                  {f.resolved ? <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" /> : <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />}
                </button>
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
  onNavigate,
}: {
  findings: AuditFinding[];
  onResolve: (id: string, resolved: boolean) => void;
  onNavigate: NavigateFn;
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
            <Card key={f.id} className={cn("cursor-pointer transition-shadow hover:shadow-md", f.resolved && "opacity-60")} onClick={() => onNavigate("audit-detail", { clientId: f.clientId, findingId: f.id })}>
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
                      <Badge variant="outline">{f.category}</Badge>
                      {client && (
                        <span className="text-xs text-muted-foreground">{client.name}</span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold">{f.title}</p>
                    <p className={cn("mt-0.5 text-xs text-muted-foreground", f.resolved && "line-through")}>
                      {f.message}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:shrink-0" onClick={(e) => e.stopPropagation()}>
                  <label className="flex cursor-pointer items-center gap-2 text-sm">
                    <Checkbox checked={f.resolved} onChange={(v) => onResolve(f.id, v)} />
                    <span className="text-muted-foreground">対応済み</span>
                  </label>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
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

function TimelinePage({ onNavigate }: { onNavigate: NavigateFn }) {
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
                        onClick={() => onNavigate("detail", { clientId: t.clientId })}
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

// ─── Page: AI Audit Detail ───────────────────────────────────────────────────

function AuditDetailPage({
  findingId,
  findings,
  tasks,
  onNavigate,
  onResolve,
  onCreateTask,
}: {
  findingId: string;
  findings: AuditFinding[];
  tasks: Task[];
  onNavigate: NavigateFn;
  onResolve: (id: string, resolved: boolean) => void;
  onCreateTask: (findingId: string) => void;
}) {
  const finding = findings.find((f) => f.id === findingId);
  if (!finding) return <div className="py-12 text-center text-muted-foreground">指摘が見つかりません</div>;

  const client = CLIENTS.find((c) => c.id === finding.clientId)!;
  const relatedTask = tasks.find((t) => t.findingId === findingId);

  return (
    <div className="space-y-6">
      <Card className="border-l-4" style={{ borderLeftColor: finding.risk === "高" ? "#ef4444" : finding.risk === "中" ? "#eab308" : "#22c55e" }}>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={riskBadgeVariant(finding.risk)}>リスク: {finding.risk}</Badge>
                <Badge variant="outline">{finding.category}</Badge>
                <Badge variant="secondary">{finding.detectedAt} 検出</Badge>
              </div>
              <h2 className="mt-3 text-xl font-bold">{finding.title}</h2>
              <button onClick={() => onNavigate("detail", { clientId: client.id })} className="mt-2 flex items-center gap-1 text-sm text-primary hover:underline">
                <Building2 className="h-3.5 w-3.5" />{client.name}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                <Checkbox checked={finding.resolved} onChange={(v) => onResolve(finding.id, v)} />
                対応済みにする
              </label>
              {!relatedTask && !finding.resolved && (
                <Button onClick={() => onCreateTask(finding.id)}>
                  <Plus className="h-4 w-4" />タスクを作成
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><Bot className="h-4 w-4 text-primary" />AI分析結果</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{finding.description}</p>
              <div className="mt-4 rounded-lg bg-muted/50 p-4">
                <p className="text-xs font-semibold text-muted-foreground">想定される影響</p>
                <p className="mt-1 text-sm">{finding.impact}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><Lightbulb className="h-4 w-4 text-primary" />推奨対応</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{finding.recommendation}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><Target className="h-4 w-4 text-primary" />検出根拠データ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {finding.evidence.map((e) => (
                <div key={e} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />{e}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">関連情報</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2">
                <Scale className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">関連法令</p>
                  <p className="text-sm font-medium">{finding.legalBasis}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Building2 className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">対象企業</p>
                  <p className="text-sm font-medium">{client.name}</p>
                  <p className="text-xs text-muted-foreground">{client.employees}名 · {client.industry}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {relatedTask ? (
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader><CardTitle className="text-base">関連タスク</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm font-semibold">{relatedTask.title}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", taskStatusColor(relatedTask.status))}>{relatedTask.status}</span>
                  <Badge variant={priorityBadgeVariant(relatedTask.priority)}>優先度: {relatedTask.priority}</Badge>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">期限: {relatedTask.dueDate}</p>
                <Button size="sm" className="mt-3 w-full" onClick={() => onNavigate("task-board", { clientId: client.id, taskId: relatedTask.id })}>
                  タスク詳細を見る
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <ListTodo className="mx-auto h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">関連タスクは未作成です</p>
                {!finding.resolved && (
                  <Button size="sm" className="mt-3" onClick={() => onCreateTask(finding.id)}>
                    <Plus className="h-4 w-4" />タスクを作成
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader><CardTitle className="text-base">業務フロー</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {[
                { step: "1", label: "指摘を確認", done: true },
                { step: "2", label: "タスクを作成", done: !!relatedTask },
                { step: "3", label: "対応を実施", done: relatedTask?.status === "進行中" || relatedTask?.status === "レビュー待ち" || relatedTask?.status === "完了" },
                { step: "4", label: "対応済みにする", done: finding.resolved },
              ].map((s) => (
                <div key={s.step} className="flex items-center gap-3">
                  <div className={cn("flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold", s.done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                    {s.done ? <Check className="h-3.5 w-3.5" /> : s.step}
                  </div>
                  <span className={cn("text-sm", s.done && "text-muted-foreground line-through")}>{s.label}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// ─── Page: Task Board (Kanban + D&D) ───────────────────────────────────────

function TaskBoardPage({
  tasks,
  projects,
  clients,
  members,
  onNavigate,
  onUpdateStatus,
  filterClientId,
}: {
  tasks: Task[];
  projects: Project[];
  clients: Client[];
  members: TeamMember[];
  onNavigate: NavigateFn;
  onUpdateStatus: (id: string, status: TaskStatus) => void;
  filterClientId?: string;
}) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [memberFilter, setMemberFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const columns: TaskStatus[] = ["未着手", "進行中", "レビュー待ち", "完了"];

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (filterClientId && t.clientId !== filterClientId) return false;
      if (memberFilter !== "all" && t.assigneeId !== memberFilter) return false;
      if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
      return true;
    });
  }, [tasks, filterClientId, memberFilter, priorityFilter]);

  const handleDrop = (col: TaskStatus) => {
    if (draggedId) {
      onUpdateStatus(draggedId, col);
      setDraggedId(null);
    }
  };

  const colColors: Record<TaskStatus, string> = {
    "未着手": "border-t-gray-400",
    "進行中": "border-t-blue-500",
    "レビュー待ち": "border-t-purple-500",
    "完了": "border-t-green-500",
  };

  return (
    <div className="space-y-4">
      {filterClientId && (
        <div className="flex items-center gap-2 rounded-lg border bg-primary/5 px-4 py-2 text-sm">
          <Building2 className="h-4 w-4 text-primary" />
          <span>フィルタ中:</span>
          <span className="font-semibold">{clients.find((c) => c.id === filterClientId)?.name}</span>
          <button onClick={() => onNavigate("task-board")} className="ml-auto text-xs text-primary hover:underline">解除</button>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <Select value={memberFilter} onChange={setMemberFilter} options={[
            { value: "all", label: "担当者: すべて" },
            ...members.map((m) => ({ value: m.id, label: m.name })),
          ]} />
          <Select value={priorityFilter} onChange={setPriorityFilter} options={[
            { value: "all", label: "優先度: すべて" },
            { value: "高", label: "高" }, { value: "中", label: "中" }, { value: "低", label: "低" },
          ]} />
        </div>
        <p className="text-sm text-muted-foreground">
          {filtered.length}件 · 期限超過 <span className="text-red-600 font-semibold">{filtered.filter((t) => isOverdue(t.dueDate) && t.status !== "完了").length}</span>件
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col) => {
          const colTasks = filtered.filter((t) => t.status === col);
          return (
            <div
              key={col}
              className={cn("rounded-xl border border-t-4 bg-muted/20 p-3 min-h-[400px]", colColors[col])}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(col)}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <h3 className="text-sm font-semibold">{col}</h3>
                <Badge variant="secondary">{colTasks.length}</Badge>
              </div>
              <div className="space-y-2">
                {colTasks.map((t) => {
                  const client = clients.find((c) => c.id === t.clientId);
                  const project = projects.find((p) => p.id === t.projectId);
                  const overdue = isOverdue(t.dueDate) && t.status !== "完了";
                  return (
                    <Card
                      key={t.id}
                      draggable
                      onDragStart={() => setDraggedId(t.id)}
                      onDragEnd={() => setDraggedId(null)}
                      className={cn("cursor-grab active:cursor-grabbing transition-shadow hover:shadow-md", draggedId === t.id && "opacity-50 ring-2 ring-primary")}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-start gap-2">
                          <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-1">
                              <p className="text-sm font-semibold leading-snug">{t.title}</p>
                              <Badge variant={priorityBadgeVariant(t.priority)} className="shrink-0">{t.priority}</Badge>
                            </div>
                            <button onClick={() => onNavigate("detail", { clientId: t.clientId, detailTab: "案件・タスク" })} className="mt-1 text-xs text-primary hover:underline truncate block max-w-full">
                              {client?.name}
                            </button>
                            {project && (
                              <p className="mt-0.5 text-[10px] text-muted-foreground flex items-center gap-1">
                                <Layers className="h-3 w-3" />{project.title}
                              </p>
                            )}
                            <div className="mt-2 flex items-center justify-between">
                              <span className="text-[10px] text-muted-foreground">{t.assignee}</span>
                              <span className={cn("text-[10px]", overdue ? "text-red-600 font-bold" : "text-muted-foreground")}>{t.dueDate}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                {colTasks.length === 0 && (
                  <div className="rounded-lg border border-dashed py-8 text-center text-xs text-muted-foreground">
                    ここにドロップ
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Page: Task Management (List view) ─────────────────────────────────────

function TaskManagementPage({
  tasks,
  onNavigate,
  onUpdateStatus,
  filterClientId,
}: {
  tasks: Task[];
  onNavigate: NavigateFn;
  onUpdateStatus: (id: string, status: TaskStatus) => void;
  filterClientId?: string;
}) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (filterClientId && t.clientId !== filterClientId) return false;
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
      return true;
    });
  }, [tasks, filterClientId, statusFilter, priorityFilter]);

  const columns: TaskStatus[] = ["未着手", "進行中", "レビュー待ち", "完了"];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <Select value={statusFilter} onChange={setStatusFilter} options={[
            { value: "all", label: "ステータス: すべて" },
            ...columns.map((s) => ({ value: s, label: s })),
          ]} />
          <Select value={priorityFilter} onChange={setPriorityFilter} options={[
            { value: "all", label: "優先度: すべて" },
            { value: "高", label: "高" }, { value: "中", label: "中" }, { value: "低", label: "低" },
          ]} />
        </div>
        <div className="flex gap-2 text-sm text-muted-foreground">
          <span>全{filtered.length}件</span>
          <span>·</span>
          <span className="text-red-600">高優先: {filtered.filter((t) => t.priority === "高" && t.status !== "完了").length}件</span>
        </div>
      </div>

      {/* Kanban */}
      <div className="grid gap-4 lg:grid-cols-3">
        {columns.map((col) => {
          const colTasks = filtered.filter((t) => t.status === col);
          return (
            <div key={col} className="rounded-xl border bg-muted/20 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold">{col}</h3>
                <Badge variant="secondary">{colTasks.length}</Badge>
              </div>
              <div className="space-y-3">
                {colTasks.map((t) => {
                  const client = CLIENTS.find((c) => c.id === t.clientId);
                  return (
                    <Card key={t.id} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => client && onNavigate("detail", { clientId: client.id })}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold leading-snug">{t.title}</p>
                          <Badge variant={priorityBadgeVariant(t.priority)}>{t.priority}</Badge>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{t.description}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <button onClick={(e) => { e.stopPropagation(); onNavigate("detail", { clientId: t.clientId }); }} className="text-xs text-primary hover:underline">
                            {client?.name}
                          </button>
                          <span className="text-xs text-muted-foreground">{t.dueDate}</span>
                        </div>
                        {col !== "完了" && (
                          <div className="mt-3 flex gap-1" onClick={(e) => e.stopPropagation()}>
                            {col === "未着手" && (
                              <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => onUpdateStatus(t.id, "進行中")}>着手する</Button>
                            )}
                            {col === "進行中" && (
                              <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => onUpdateStatus(t.id, "レビュー待ち")}>レビュー依頼</Button>
                            )}
                            {col === "レビュー待ち" && (
                              <Button size="sm" className="h-7 text-xs" onClick={() => onUpdateStatus(t.id, "完了")}>
                                <CheckCircle2 className="h-3 w-3" />完了
                              </Button>
                            )}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
                {colTasks.length === 0 && (
                  <p className="py-6 text-center text-xs text-muted-foreground">タスクなし</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Page: Notification Center ─────────────────────────────────────────────

function NotificationCenterPage({
  notifications,
  onNavigate,
  onMarkRead,
  onMarkAllRead,
}: {
  notifications: Notification[];
  onNavigate: NavigateFn;
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}) {
  const [filter, setFilter] = useState<string>("all");
  const unread = notifications.filter((n) => !n.read).length;

  const filtered = notifications.filter((n) => {
    if (filter === "unread") return !n.read;
    if (filter !== "all") return n.type === filter;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { value: "all", label: `すべて (${notifications.length})` },
            { value: "unread", label: `未読 (${unread})` },
            { value: "alert", label: "アラート" },
            { value: "task", label: "タスク" },
            { value: "info", label: "お知らせ" },
          ].map((f) => (
            <button key={f.value} onClick={() => setFilter(f.value)} className={cn("rounded-full px-3 py-1.5 text-xs font-medium transition-colors", filter === f.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80")}>
              {f.label}
            </button>
          ))}
        </div>
        {unread > 0 && (
          <Button variant="outline" size="sm" onClick={onMarkAllRead}>すべて既読にする</Button>
        )}
      </div>

      <div className="space-y-2">
        {filtered.map((n) => (
          <Card key={n.id} className={cn("transition-colors", !n.read && "border-primary/20 bg-primary/[0.02]")}>
            <CardContent className="flex gap-4 p-4">
              <div className={cn("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full", n.type === "alert" ? "bg-red-100 text-red-600" : n.type === "task" ? "bg-yellow-100 text-yellow-700" : "bg-blue-100 text-blue-600")}>
                {n.type === "alert" ? <AlertTriangle className="h-4 w-4" /> : n.type === "task" ? <ListTodo className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className={cn("text-sm font-semibold", !n.read && "text-foreground")}>{n.title}</p>
                  {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-primary mt-1.5" />}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-muted-foreground">{n.time}</span>
                  {n.clientId && (
                    <button onClick={() => onNavigate("detail", { clientId: n.clientId })} className="text-xs text-primary hover:underline">
                      顧問先を見る
                    </button>
                  )}
                  {n.findingId && (
                    <button onClick={() => onNavigate("audit-detail", { findingId: n.findingId, clientId: n.clientId })} className="text-xs text-primary hover:underline">
                      監査詳細
                    </button>
                  )}
                  {!n.read && (
                    <button onClick={() => onMarkRead(n.id)} className="text-xs text-muted-foreground hover:text-foreground">
                      既読にする
                    </button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── Page: Client Register ─────────────────────────────────────────────────

function ClientRegisterPage({ onNavigate, onRegister }: { onNavigate: NavigateFn; onRegister: (client: Client) => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "", contact: "", contactEmail: "", contactPhone: "", employees: "", plan: "スタンダード" as Plan,
    address: "", industry: "", corporateNumber: "", contractStart: "2026/08/05",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = () => {
    const newClient: Client = {
      id: String(Date.now()),
      name: form.name,
      contact: form.contact,
      contactEmail: form.contactEmail,
      contactPhone: form.contactPhone,
      employees: parseInt(form.employees) || 0,
      plan: form.plan,
      risk: "低",
      lastContact: "2026/08/05",
      address: form.address,
      contractStart: form.contractStart,
      riskScore: 15,
      industry: form.industry,
      corporateNumber: form.corporateNumber,
    };
    onRegister(newClient);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="mt-4 text-xl font-bold">顧問先を登録しました</h2>
        <p className="mt-2 text-sm text-muted-foreground">{form.name} を顧問先一覧に追加しました</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="outline" onClick={() => { setSubmitted(false); setStep(1); setForm({ name: "", contact: "", contactEmail: "", contactPhone: "", employees: "", plan: "スタンダード", address: "", industry: "", corporateNumber: "", contractStart: "2026/08/05" }); }}>
            続けて登録
          </Button>
          <Button onClick={() => onNavigate("clients")}>顧問先一覧へ</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-lg font-bold">新規顧問先登録</h2>
        <p className="text-sm text-muted-foreground">顧問契約を開始する企業の情報を入力してください</p>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2">
        {["基本情報", "契約情報", "確認"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={cn("flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold", step > i + 1 ? "bg-primary text-primary-foreground" : step === i + 1 ? "bg-primary/10 text-primary ring-2 ring-primary" : "bg-muted text-muted-foreground")}>
              {step > i + 1 ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </div>
            <span className={cn("text-xs font-medium", step === i + 1 ? "text-primary" : "text-muted-foreground")}>{s}</span>
            {i < 2 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
          </div>
        ))}
      </div>

      <Card>
        <CardContent className="p-6 space-y-4">
          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label>会社名 <span className="text-red-500">*</span></Label>
                <div className="relative"><Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={form.name} onChange={(e) => update("name", e.target.value)} className="pl-9" placeholder="株式会社〇〇" /></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>担当者名 <span className="text-red-500">*</span></Label><Input value={form.contact} onChange={(e) => update("contact", e.target.value)} placeholder="田中 太郎" /></div>
                <div className="space-y-2"><Label>業種</Label><Input value={form.industry} onChange={(e) => update("industry", e.target.value)} placeholder="IT・通信" /></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>メールアドレス</Label><div className="relative"><Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={form.contactEmail} onChange={(e) => update("contactEmail", e.target.value)} className="pl-9" /></div></div>
                <div className="space-y-2"><Label>電話番号</Label><div className="relative"><Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={form.contactPhone} onChange={(e) => update("contactPhone", e.target.value)} className="pl-9" /></div></div>
              </div>
              <div className="space-y-2"><Label>所在地</Label><div className="relative"><MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={form.address} onChange={(e) => update("address", e.target.value)} className="pl-9" placeholder="東京都..." /></div></div>
            </>
          )}
          {step === 2 && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>従業員数</Label><div className="relative"><Users className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input type="number" value={form.employees} onChange={(e) => update("employees", e.target.value)} className="pl-9" placeholder="50" /></div></div>
                <div className="space-y-2"><Label>契約プラン</Label><Select value={form.plan} onChange={(v) => update("plan", v)} options={[{ value: "スタンダード", label: "スタンダード" }, { value: "プレミアム", label: "プレミアム" }, { value: "エンタープライズ", label: "エンタープライズ" }]} /></div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>法人番号</Label><Input value={form.corporateNumber} onChange={(e) => update("corporateNumber", e.target.value)} placeholder="1234567890123" /></div>
                <div className="space-y-2"><Label>契約開始日</Label><Input value={form.contractStart} onChange={(e) => update("contractStart", e.target.value)} /></div>
              </div>
            </>
          )}
          {step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">以下の内容で登録します。よろしいですか？</p>
              {[
                { label: "会社名", value: form.name }, { label: "担当者", value: form.contact },
                { label: "従業員数", value: `${form.employees}名` }, { label: "プラン", value: form.plan },
                { label: "所在地", value: form.address }, { label: "契約開始日", value: form.contractStart },
              ].map((r) => (
                <div key={r.label} className="flex justify-between rounded-lg border px-4 py-2.5 text-sm">
                  <span className="text-muted-foreground">{r.label}</span>
                  <span className="font-medium">{r.value || "—"}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => step > 1 ? setStep(step - 1) : onNavigate("clients")}>
          {step > 1 ? "戻る" : "キャンセル"}
        </Button>
        {step < 3 ? (
          <Button onClick={() => setStep(step + 1)} disabled={step === 1 && !form.name}>次へ</Button>
        ) : (
          <Button onClick={handleSubmit} disabled={!form.name}><UserPlus className="h-4 w-4" />登録する</Button>
        )}
      </div>
    </div>
  );
}

// ─── Page: Executive Report ────────────────────────────────────────────────

function ExecutiveReportPage({ clientId, onNavigate, clients, findings }: { clientId?: string; onNavigate: NavigateFn; clients: Client[]; findings: AuditFinding[] }) {
  const [selectedId, setSelectedId] = useState(clientId ?? "1");
  const client = clients.find((c) => c.id === selectedId)!;
  const clientFindings = findings.filter((f) => f.clientId === selectedId && !f.resolved);

  const metrics = [
    { label: "コンプライアンススコア", value: 100 - client.riskScore, unit: "点", trend: "+3", up: true, icon: <Shield className="h-5 w-5" /> },
    { label: "有給取得率", value: 62.3, unit: "%", trend: "-4.2%", up: false, icon: <Calendar className="h-5 w-5" /> },
    { label: "離職率（年間）", value: 8.5, unit: "%", trend: "+1.2%", up: false, icon: <Users className="h-5 w-5" /> },
    { label: "平均残業時間", value: 22.1, unit: "h/月", trend: "+3.8h", up: false, icon: <Clock className="h-5 w-5" /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold">経営者向けレポート</h2>
          <p className="text-sm text-muted-foreground">顧問先の経営者に共有する労務サマリーレポート</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedId} onChange={setSelectedId} className="min-w-[200px]" options={clients.map((c) => ({ value: c.id, label: c.name }))} />
          <Button variant="outline"><Download className="h-4 w-4" />PDF</Button>
          <Button><Send className="h-4 w-4" />共有</Button>
        </div>
      </div>

      <Card className="border-primary/20 bg-gradient-to-r from-blue-50 via-white to-white">
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-primary">2026年8月 月次レポート</p>
              <h3 className="mt-1 text-xl font-bold">{client.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{client.industry} · {client.employees}名 · 顧問契約開始 {client.contractStart}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">総合評価</p>
              <p className={cn("text-3xl font-bold", riskColor(client.risk))}>{client.risk === "低" ? "A" : client.risk === "中" ? "B" : "C"}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">{m.label}</p>
                  <p className="mt-1 text-2xl font-bold">{m.value}<span className="text-sm font-normal text-muted-foreground">{m.unit}</span></p>
                  <p className={cn("mt-1 flex items-center gap-1 text-xs", m.up ? "text-green-600" : "text-red-600")}>
                    {m.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    前月比 {m.trend}
                  </p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">{m.icon}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">リスク内訳</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "労働時間管理", score: 72, color: "bg-red-500" },
              { label: "規程・制度整備", score: 85, color: "bg-yellow-500" },
              { label: "社会保険・給与", score: 92, color: "bg-green-500" },
              { label: "安全衛生", score: 88, color: "bg-green-500" },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex justify-between text-sm"><span>{r.label}</span><span className="font-medium">{r.score}点</span></div>
                <div className="mt-1.5 h-2 rounded-full bg-muted"><div className={cn("h-2 rounded-full", r.color)} style={{ width: `${r.score}%` }} /></div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">要対応事項</CardTitle><CardDescription>経営者への報告推奨事項</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            {clientFindings.length > 0 ? clientFindings.map((f) => (
              <button key={f.id} onClick={() => onNavigate("audit-detail", { clientId: selectedId, findingId: f.id })} className="flex w-full items-start gap-3 rounded-lg border p-3 text-left hover:bg-accent/50 transition-colors">
                <Badge variant={riskBadgeVariant(f.risk)}>{f.risk}</Badge>
                <div className="flex-1"><p className="text-sm font-medium">{f.title}</p><p className="text-xs text-muted-foreground mt-0.5">{f.message}</p></div>
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
              </button>
            )) : (
              <div className="py-6 text-center"><CheckCircle2 className="mx-auto h-8 w-8 text-green-500" /><p className="mt-2 text-sm text-muted-foreground">現在、要対応事項はありません</p></div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">AIサマリーコメント</CardTitle></CardHeader>
        <CardContent>
          <div className="rounded-lg bg-muted/30 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10"><Bot className="h-4 w-4 text-primary" /></div>
              <p className="text-sm leading-relaxed">
                {client.name}の8月労務状況を分析しました。コンプライアンススコアは{100 - client.riskScore}点で、
                {client.risk === "高" ? "早急な対応が必要な項目があります。" : client.risk === "中" ? "一部改善の余地があります。" : "概ね良好な状態です。"}
                {clientFindings.length > 0 && ` 特に「${clientFindings[0].title}」について、経営判断が必要です。`}
                詳細は添付の監査レポートをご確認ください。
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Page: Team Dashboard ────────────────────────────────────────────────────

function TeamDashboardPage({ tasks, projects, clients, members }: { tasks: Task[]; projects: Project[]; clients: Client[]; members: TeamMember[] }) {
  const today = "2026/08/05";
  const todayTasks = tasks.filter((t) => t.dueDate === today || (t.status !== "完了" && !isOverdue(t.dueDate)));
  const notStarted = tasks.filter((t) => t.status === "未着手").length;
  const inProgress = tasks.filter((t) => t.status === "進行中" || t.status === "レビュー待ち").length;
  const overdue = tasks.filter((t) => isOverdue(t.dueDate) && t.status !== "完了").length;
  const done = tasks.filter((t) => t.status === "完了").length;
  const completionRate = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  const byMember = members.map((m) => ({
    name: m.name.split(" ")[0],
    value: tasks.filter((t) => t.assigneeId === m.id && t.status !== "完了").length,
    color: "bg-primary",
  }));

  const byClient = clients.slice(0, 6).map((c) => ({
    name: c.name.replace(/株式会社|有限会社|合同会社|医療法人社団 /g, "").slice(0, 8),
    value: tasks.filter((t) => t.clientId === c.id && t.status !== "完了").length,
    color: "bg-blue-500",
  })).filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="本日のタスク" value={`${todayTasks.length}件`} icon={<Calendar className="h-5 w-5" />} />
        <StatCard label="未着手" value={`${notStarted}件`} icon={<Clock className="h-5 w-5" />} accent="text-gray-600" />
        <StatCard label="進行中" value={`${inProgress}件`} icon={<Activity className="h-5 w-5" />} accent="text-blue-600" />
        <StatCard label="期限超過" value={`${overdue}件`} icon={<AlertTriangle className="h-5 w-5" />} accent="text-red-600" />
        <StatCard label="完了率" value={`${completionRate}%`} icon={<CheckCircle2 className="h-5 w-5" />} accent="text-green-600" trend={`完了 ${done}件`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle className="text-base">チーム稼働状況</CardTitle><CardDescription>タスクステータス分布</CardDescription></CardHeader>
          <CardContent>
            <SimplePieChart segments={[
              { label: "未着手", value: notStarted, color: "#9ca3af" },
              { label: "進行中", value: tasks.filter((t) => t.status === "進行中").length, color: "#3b82f6" },
              { label: "レビュー待ち", value: tasks.filter((t) => t.status === "レビュー待ち").length, color: "#a855f7" },
              { label: "完了", value: done, color: "#22c55e" },
            ]} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle className="text-base">担当者別件数</CardTitle><CardDescription>未完了タスク</CardDescription></CardHeader>
          <CardContent><SimpleBarChart data={byMember} /></CardContent>
        </Card>
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle className="text-base">顧客別件数</CardTitle><CardDescription>未完了タスク</CardDescription></CardHeader>
          <CardContent><SimpleBarChart data={byClient} /></CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">進行中案件</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {projects.filter((p) => p.status === "進行中").slice(0, 5).map((p) => {
              const client = clients.find((c) => c.id === p.clientId);
              const assignee = members.find((m) => m.id === p.assigneeId);
              return (
                <div key={p.id} className="rounded-lg border p-3">
                  <div className="flex justify-between"><p className="text-sm font-semibold">{p.title}</p><span className="text-xs font-bold text-primary">{p.progress}%</span></div>
                  <p className="text-xs text-muted-foreground mt-0.5">{client?.name} · {assignee?.name}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-1.5 rounded-full bg-primary" style={{ width: `${p.progress}%` }} /></div>
                </div>
              );
            })}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">メンバーステータス</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {members.map((m) => (
              <div key={m.id} className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{m.avatar}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.role} · {m.team}</p>
                </div>
                <span className={cn("flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium", memberStatusColor(m.status))}>
                  {memberStatusIcon(m.status)}{m.status}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ─── Page: Members List ──────────────────────────────────────────────────────

function MembersPage({ members, tasks, projects, onNavigate }: { members: TeamMember[]; tasks: Task[]; projects: Project[]; clients: Client[]; onNavigate: NavigateFn }) {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = members.filter((m) => {
    if (search && !m.name.includes(search) && !m.role.includes(search)) return false;
    if (deptFilter !== "all" && m.department !== deptFilter) return false;
    if (statusFilter !== "all" && m.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <Card><CardContent className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="名前・役職で検索..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Select value={deptFilter} onChange={setDeptFilter} options={[
              { value: "all", label: "部署: すべて" },
              ...(["労務1部", "労務2部", "社保部", "総務部"] as Department[]).map((d) => ({ value: d, label: d })),
            ]} />
            <Select value={statusFilter} onChange={setStatusFilter} options={[
              { value: "all", label: "ステータス: すべて" },
              ...(["対応中", "外出中", "会議中", "離席中"] as MemberStatus[]).map((s) => ({ value: s, label: s })),
            ]} />
          </div>
        </div>
      </CardContent></Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => {
          const stats = getMemberStats(m.id, tasks, projects);
          return (
            <Card key={m.id} className="cursor-pointer transition-shadow hover:shadow-md" onClick={() => onNavigate("member-detail", { memberId: m.id })}>
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">{m.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{m.name}</p>
                      <span className={cn("flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium", memberStatusColor(m.status))}>
                        {memberStatusIcon(m.status)}{m.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{m.role} · {m.department}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    { label: "担当企業", value: `${m.assignedClientIds.length}社` },
                    { label: "担当タスク", value: `${stats.totalTasks}件` },
                    { label: "進行中", value: `${stats.inProgress}件` },
                    { label: "完了率", value: `${stats.completionRate}%` },
                  ].map((s) => (
                    <div key={s.label} className="rounded-lg bg-muted/30 px-3 py-2 text-center">
                      <p className="text-sm font-bold">{s.value}</p>
                      <p className="text-[10px] text-muted-foreground">{s.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ─── Page: Member Detail ─────────────────────────────────────────────────────

function MemberDetailPage({ memberId, members, tasks, projects, clients, onNavigate }: { memberId: string; members: TeamMember[]; tasks: Task[]; projects: Project[]; clients: Client[]; onNavigate: NavigateFn }) {
  const member = members.find((m) => m.id === memberId)!;
  const stats = getMemberStats(memberId, tasks, projects);
  const memberTasks = tasks.filter((t) => t.assigneeId === memberId);
  const memberProjects = projects.filter((p) => p.assigneeId === memberId);
  const activities = MEMBER_ACTIVITIES.filter((a) => a.memberId === memberId);
  const assignedClients = clients.filter((c) => member.assignedClientIds.includes(c.id));

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">{member.avatar}</div>
            <div>
              <h2 className="text-xl font-bold">{member.name}</h2>
              <p className="text-sm text-muted-foreground">{member.role} · {member.department} · {member.team}</p>
              <div className="mt-2 flex gap-2">
                <span className={cn("flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium", memberStatusColor(member.status))}>
                  {memberStatusIcon(member.status)}{member.status}
                </span>
                <Badge variant="outline">{member.email}</Badge>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-4">
            {[
              { label: "担当企業", value: `${assignedClients.length}社` },
              { label: "担当タスク", value: `${stats.totalTasks}件` },
              { label: "進行中", value: `${stats.inProgress}件` },
              { label: "今月完了率", value: `${stats.completionRate}%` },
            ].map((s) => (
              <div key={s.label} className="rounded-lg border bg-muted/20 p-4 text-center">
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">担当顧客</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {assignedClients.map((c) => (
              <button key={c.id} onClick={() => onNavigate("detail", { clientId: c.id })} className="flex w-full items-center gap-3 rounded-lg border p-3 text-left hover:bg-accent/50">
                <Building2 className="h-4 w-4 text-primary shrink-0" />
                <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{c.name}</p><p className="text-xs text-muted-foreground">{c.employees}名 · {c.plan}</p></div>
                <Badge variant={riskBadgeVariant(c.risk)}>{c.risk}</Badge>
              </button>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">担当案件</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {memberProjects.filter((p) => p.status === "進行中").map((p) => {
              const client = clients.find((c) => c.id === p.clientId);
              return (
                <div key={p.id} className="rounded-lg border p-3">
                  <div className="flex justify-between"><p className="text-sm font-semibold">{p.title}</p><span className="text-xs font-bold">{p.progress}%</span></div>
                  <p className="text-xs text-muted-foreground">{client?.name}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-1.5 rounded-full bg-primary" style={{ width: `${p.progress}%` }} /></div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">現在のタスク</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {memberTasks.filter((t) => t.status !== "完了").map((t) => {
            const client = clients.find((c) => c.id === t.clientId);
            return (
              <div key={t.id} className="flex items-center gap-3 rounded-lg border p-3">
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", taskStatusColor(t.status))}>{t.status}</span>
                <div className="flex-1"><p className="text-sm font-medium">{t.title}</p><p className="text-xs text-muted-foreground">{client?.name}</p></div>
                <Badge variant={priorityBadgeVariant(t.priority)}>{t.priority}</Badge>
                <span className={cn("text-xs", isOverdue(t.dueDate) ? "text-red-600 font-bold" : "text-muted-foreground")}>{t.dueDate}</span>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">直近活動履歴</CardTitle></CardHeader>
        <CardContent>
          <div className="relative pl-6 space-y-4">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
            {activities.map((a) => {
              const client = clients.find((c) => c.id === a.clientId);
              return (
                <div key={a.id} className="relative">
                  <div className="absolute -left-6 top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-primary" />
                  <p className="text-xs text-muted-foreground">{a.date}</p>
                  <p className="text-sm font-medium">{a.title}</p>
                  <p className="text-xs text-primary">{client?.name} · {a.type}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Page: AI Business Assistant ─────────────────────────────────────────────

function AIBusinessAssistantPage({ tasks, projects, clients, members, onNavigate }: { tasks: Task[]; projects: Project[]; clients: Client[]; members: TeamMember[]; onNavigate: NavigateFn }) {
  const alerts = useMemo(() => {
    const items: { id: string; type: "danger" | "warning" | "info"; title: string; description: string; action?: () => void; actionLabel?: string }[] = [];

    const overdueTasks = tasks.filter((t) => isOverdue(t.dueDate) && t.status !== "完了");
    if (overdueTasks.length > 0) {
      items.push({
        id: "overdue", type: "danger",
        title: `期限超過タスクが${overdueTasks.length}件あります`,
        description: overdueTasks.map((t) => `「${t.title}」（${t.assignee}）`).slice(0, 3).join("、") + (overdueTasks.length > 3 ? " 他" : ""),
        action: () => onNavigate("task-board"), actionLabel: "タスクボードを確認",
      });
    }

    members.forEach((m) => {
      const count = tasks.filter((t) => t.assigneeId === m.id && t.status !== "完了").length;
      if (count >= 5) {
        items.push({
          id: `load-${m.id}`, type: "warning",
          title: `${m.name}にタスクが集中しています（${count}件）`,
          description: "タスクの再分配を検討してください。",
          action: () => onNavigate("member-detail", { memberId: m.id }), actionLabel: "メンバー詳細",
        });
      }
    });

    clients.forEach((c) => {
      const daysSince = Math.floor((new Date("2026-08-05").getTime() - new Date(c.lastContact.replace(/\//g, "-")).getTime()) / 86400000);
      if (daysSince >= 14) {
        items.push({
          id: `contact-${c.id}`, type: "warning",
          title: `${c.name.replace(/株式会社|有限会社|合同会社|医療法人社団 /g, "")}の対応が${daysSince}日間ありません`,
          description: `最終対応日: ${c.lastContact}。定期フォローアップを推奨します。`,
          action: () => onNavigate("detail", { clientId: c.id }), actionLabel: "顧問先詳細",
        });
      }
    });

    projects.filter((p) => p.status === "進行中" && p.progress < 30).forEach((p) => {
      const client = clients.find((c) => c.id === p.clientId);
      const daysLeft = Math.floor((new Date(p.dueDate.replace(/\//g, "-")).getTime() - new Date("2026-08-05").getTime()) / 86400000);
      if (daysLeft <= 20) {
        items.push({
          id: `stalled-${p.id}`, type: "info",
          title: `${client?.name.replace(/株式会社|有限会社|合同会社|医療法人社団 /g, "")}の「${p.title}」進捗が停滞`,
          description: `進捗${p.progress}% · 期限まで${daysLeft}日。`,
          action: () => onNavigate("detail", { clientId: p.clientId, detailTab: "案件・タスク" }), actionLabel: "案件を確認",
        });
      }
    });

    return items;
  }, [tasks, projects, clients, members, onNavigate]);

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 bg-gradient-to-r from-blue-50 to-white">
        <CardContent className="flex items-start gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Sparkles className="h-6 w-6" /></div>
          <div>
            <h2 className="text-lg font-bold">AI 業務アシスタント</h2>
            <p className="mt-1 text-sm text-muted-foreground">チーム運営上の問題を自動検知し、業務漏れを防止します</p>
            <div className="mt-3 flex gap-3 text-sm">
              <span className="text-red-600 font-semibold">{alerts.filter((a) => a.type === "danger").length} 重大</span>
              <span className="text-yellow-600 font-semibold">{alerts.filter((a) => a.type === "warning").length} 注意</span>
              <span className="text-blue-600 font-semibold">{alerts.filter((a) => a.type === "info").length} 情報</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {alerts.map((a) => (
          <Card key={a.id} className={cn(a.type === "danger" && "border-red-200", a.type === "warning" && "border-yellow-200")}>
            <CardContent className="flex gap-4 p-4">
              <div className={cn("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                a.type === "danger" ? "bg-red-100 text-red-600" : a.type === "warning" ? "bg-yellow-100 text-yellow-700" : "bg-blue-100 text-blue-600"
              )}>
                {a.type === "danger" ? <AlertTriangle className="h-4 w-4" /> : a.type === "warning" ? <Clock className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{a.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{a.description}</p>
                {a.action && (
                  <Button size="sm" variant="outline" className="mt-2 h-7 text-xs" onClick={a.action}>{a.actionLabel}</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        {alerts.length === 0 && (
          <div className="py-12 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-green-500" />
            <p className="mt-2 font-medium">問題は検出されませんでした</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Page: Client × Assignee Matrix ────────────────────────────────────────

function ClientAssigneeMatrixPage({ members, clients, onNavigate }: { members: TeamMember[]; clients: Client[]; onNavigate: NavigateFn }) {
  const [deptFilter, setDeptFilter] = useState("all");
  const [teamFilter, setTeamFilter] = useState("all");

  const filteredMembers = members.filter((m) => {
    if (deptFilter !== "all" && m.department !== deptFilter) return false;
    if (teamFilter !== "all" && m.team !== teamFilter) return false;
    return true;
  });

  const teams = [...new Set(members.map((m) => m.team))];

  return (
    <div className="space-y-4">
      <Card><CardContent className="p-4">
        <div className="flex flex-wrap gap-2">
          <Select value={deptFilter} onChange={setDeptFilter} options={[
            { value: "all", label: "部署: すべて" },
            ...(["労務1部", "労務2部", "社保部", "総務部"] as Department[]).map((d) => ({ value: d, label: d })),
          ]} />
          <Select value={teamFilter} onChange={setTeamFilter} options={[
            { value: "all", label: "チーム: すべて" },
            ...teams.map((t) => ({ value: t, label: t })),
          ]} />
        </div>
      </CardContent></Card>

      <Card><CardContent className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              <th className="sticky left-0 bg-muted/40 px-4 py-3 text-left font-medium min-w-[200px]">顧問先</th>
              {filteredMembers.map((m) => (
                <th key={m.id} className="px-3 py-3 text-center font-medium min-w-[80px]">
                  <button onClick={() => onNavigate("member-detail", { memberId: m.id })} className="hover:text-primary">
                    <div className="flex h-7 w-7 mx-auto items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{m.avatar}</div>
                    <p className="mt-1 text-[10px] truncate max-w-[72px]">{m.name.split(" ")[0]}</p>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-b hover:bg-muted/20">
                <td className="sticky left-0 bg-white px-4 py-3">
                  <button onClick={() => onNavigate("detail", { clientId: c.id })} className="font-medium text-primary hover:underline text-left truncate max-w-[180px] block">
                    {c.name.replace(/株式会社|有限会社|合同会社|医療法人社団 /g, "")}
                  </button>
                </td>
                {filteredMembers.map((m) => {
                  const assigned = m.assignedClientIds.includes(c.id);
                  return (
                    <td key={m.id} className="px-3 py-3 text-center">
                      {assigned ? (
                        <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-primary">
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                      ) : (
                        <div className="mx-auto h-7 w-7 rounded-full bg-muted/50" />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent></Card>
      <p className="text-xs text-muted-foreground">● = 担当あり · クリックで詳細画面へ遷移</p>
    </div>
  );
}

// ─── Main App ──────────────────────────────────────────────────────────────

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState<Page>("dashboard");
  const [navParams, setNavParams] = useState<NavParams>({});
  const [clients, setClients] = useState(CLIENTS);
  const [findings, setFindings] = useState(AUDIT_FINDINGS);
  const [tasks, setTasks] = useState(TASKS);
  const [projects] = useState(PROJECTS);
  const [members] = useState(MEMBERS);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const navigate: NavigateFn = (p, params) => {
    setPage(p);
    if (params) setNavParams(params);
    else setNavParams({});
  };

  const handleResolve = (id: string, resolved: boolean) => {
    setFindings((prev) => prev.map((f) => (f.id === id ? { ...f, resolved } : f)));
  };

  const handleCreateTask = (findingId: string) => {
    const finding = findings.find((f) => f.id === findingId);
    if (!finding) return;
    const existing = tasks.find((t) => t.findingId === findingId);
    if (existing) { navigate("task-board", { clientId: finding.clientId, taskId: existing.id }); return; }
    const newTask: Task = {
      id: `tk${Date.now()}`,
      title: finding.title,
      clientId: finding.clientId,
      projectId: projects.find((p) => p.clientId === finding.clientId && p.status === "進行中")?.id ?? "p1",
      findingId,
      status: "未着手",
      priority: finding.risk === "高" ? "高" : finding.risk === "中" ? "中" : "低",
      dueDate: "2026/08/25",
      assigneeId: "m1",
      assignee: "山田 太郎",
      description: finding.recommendation,
      createdAt: "2026/08/05",
    };
    setTasks((prev) => [newTask, ...prev]);
    navigate("task-board", { clientId: finding.clientId, taskId: newTask.id });
  };

  const handleUpdateTaskStatus = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    if (status === "完了") {
      const task = tasks.find((t) => t.id === id);
      if (task?.findingId) handleResolve(task.findingId, true);
    }
  };

  const handleRegister = (client: Client) => {
    setClients((prev) => [client, ...prev]);
  };

  const handleMarkRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const selectedClientId = navParams.clientId ?? "1";

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const pageTitles: Record<Page, { title: string; subtitle?: string }> = {
    login: { title: "" },
    dashboard: { title: "ダッシュボード", subtitle: "2026年8月5日（火）" },
    clients: { title: "顧問先一覧", subtitle: `${clients.length}社を管理中` },
    detail: { title: "顧問先詳細", subtitle: clients.find((c) => c.id === selectedClientId)?.name },
    audit: { title: "AI監査", subtitle: "自動レビュー結果" },
    "audit-detail": { title: "AI監査詳細", subtitle: findings.find((f) => f.id === navParams.findingId)?.title },
    tasks: { title: "タスク一覧", subtitle: `未完了 ${tasks.filter((t) => t.status !== "完了").length}件` },
    "task-board": { title: "タスクボード", subtitle: "顧客 × 案件 × タスク" },
    notifications: { title: "通知センター", subtitle: `未読 ${unreadCount}件` },
    register: { title: "顧問先登録", subtitle: "新規顧問先の追加" },
    report: { title: "経営者レポート", subtitle: "労務サマリーレポート" },
    timeline: { title: "タイムライン", subtitle: "対応履歴" },
    "team-dashboard": { title: "チームダッシュボード", subtitle: "管理者向け · チーム稼働状況" },
    members: { title: "メンバー一覧", subtitle: `${members.length}名` },
    "member-detail": { title: "メンバー詳細", subtitle: members.find((m) => m.id === navParams.memberId)?.name },
    "ai-assistant": { title: "AI業務アシスタント", subtitle: "業務漏れ・運用問題の検知" },
    matrix: { title: "担当マトリクス", subtitle: "顧客 × 担当者" },
  };

  const sidebarPage = page;

  return (
    <div className="flex min-h-screen bg-slate-50/80">
      <Sidebar current={sidebarPage} onNavigate={navigate} unreadCount={unreadCount} />
      <div className="flex min-h-screen flex-1 flex-col pb-16 lg:pb-0">
        <Header
          title={pageTitles[page].title}
          subtitle={pageTitles[page].subtitle}
          unreadCount={unreadCount}
          onNavigate={navigate}
          onLogout={() => setIsLoggedIn(false)}
        />
        <PageNavigation
          page={page}
          navParams={navParams}
          clients={clients}
          members={members}
          findings={findings}
          onNavigate={navigate}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {page === "dashboard" && <DashboardPage onNavigate={navigate} tasks={tasks} clients={clients} notifications={notifications} />}
          {page === "clients" && <ClientListPage onNavigate={navigate} clients={clients} />}
          {page === "detail" && (
            <ClientDetailPage
              clientId={selectedClientId}
              onNavigate={navigate}
              initialTab={navParams.detailTab}
              findings={findings}
              clients={clients}
              tasks={tasks}
              projects={projects}
              members={members}
            />
          )}
          {page === "audit" && <AuditPage findings={findings} onResolve={handleResolve} onNavigate={navigate} />}
          {page === "audit-detail" && navParams.findingId && (
            <AuditDetailPage
              findingId={navParams.findingId}
              findings={findings}
              tasks={tasks}
              onNavigate={navigate}
              onResolve={handleResolve}
              onCreateTask={handleCreateTask}
            />
          )}
          {page === "tasks" && (
            <TaskManagementPage
              tasks={tasks}
              onNavigate={navigate}
              onUpdateStatus={handleUpdateTaskStatus}
              filterClientId={navParams.clientId}
            />
          )}
          {page === "task-board" && (
            <TaskBoardPage
              tasks={tasks}
              projects={projects}
              clients={clients}
              members={members}
              onNavigate={navigate}
              onUpdateStatus={handleUpdateTaskStatus}
              filterClientId={navParams.clientId}
            />
          )}
          {page === "team-dashboard" && (
            <TeamDashboardPage tasks={tasks} projects={projects} clients={clients} members={members} />
          )}
          {page === "members" && (
            <MembersPage members={members} tasks={tasks} projects={projects} clients={clients} onNavigate={navigate} />
          )}
          {page === "member-detail" && navParams.memberId && (
            <MemberDetailPage memberId={navParams.memberId} members={members} tasks={tasks} projects={projects} clients={clients} onNavigate={navigate} />
          )}
          {page === "ai-assistant" && (
            <AIBusinessAssistantPage tasks={tasks} projects={projects} clients={clients} members={members} onNavigate={navigate} />
          )}
          {page === "matrix" && (
            <ClientAssigneeMatrixPage members={members} clients={clients} onNavigate={navigate} />
          )}
          {page === "notifications" && (
            <NotificationCenterPage
              notifications={notifications}
              onNavigate={navigate}
              onMarkRead={handleMarkRead}
              onMarkAllRead={handleMarkAllRead}
            />
          )}
          {page === "register" && <ClientRegisterPage onNavigate={navigate} onRegister={handleRegister} />}
          {page === "report" && <ExecutiveReportPage clientId={navParams.clientId} onNavigate={navigate} clients={clients} findings={findings} />}
          {page === "timeline" && <TimelinePage onNavigate={navigate} />}
        </main>
      </div>
      <MobileNav current={sidebarPage} onNavigate={navigate} unreadCount={unreadCount} />
    </div>
  );
}
