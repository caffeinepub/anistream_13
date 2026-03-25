import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "@tanstack/react-router";
import {
  Database,
  Edit,
  Film,
  Loader2,
  LogIn,
  Plus,
  Shield,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useDeleteSeries,
  useGetAllSeries,
  useGetUploadStats,
  useIsAdmin,
} from "../hooks/useQueries";
import {
  GENRE_LABELS,
  SAMPLE_COVER_IMAGES,
  STATUS_COLORS,
  STATUS_LABELS,
} from "../types";

function formatBytes(bytes: bigint): string {
  const n = Number(bytes);
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1073741824) return `${(n / 1048576).toFixed(1)} MB`;
  return `${(n / 1073741824).toFixed(1)} GB`;
}

export default function AdminDashboard() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: series, isLoading: seriesLoading } = useGetAllSeries();
  const { data: stats } = useGetUploadStats();
  const deleteSeries = useDeleteSeries();

  const handleLogin = async () => {
    try {
      await login();
    } catch (e: any) {
      if (e.message === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      }
    }
  };

  const handleDelete = async (id: bigint, title: string) => {
    try {
      await deleteSeries.mutateAsync(id);
      toast.success(`"${title}" deleted`);
    } catch {
      toast.error("Failed to delete series");
    }
  };

  // Not logged in
  if (!isAuthenticated) {
    return (
      <main
        className="flex-1 flex items-center justify-center"
        data-ocid="admin.panel"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-10 rounded-2xl max-w-sm w-full"
          style={{ background: "oklch(var(--surface))" }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: "oklch(var(--orange) / 0.15)" }}
          >
            <Shield size={32} style={{ color: "oklch(var(--orange))" }} />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Admin Access
          </h1>
          <p
            className="text-sm mb-6"
            style={{ color: "oklch(var(--text-secondary))" }}
          >
            Sign in with Internet Identity to access the admin dashboard.
          </p>
          <Button
            onClick={handleLogin}
            disabled={loginStatus === "logging-in"}
            className="w-full rounded-full font-semibold"
            style={{ background: "oklch(var(--orange))", color: "white" }}
            data-ocid="admin.primary_button"
          >
            {loginStatus === "logging-in" ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <LogIn className="mr-2 h-4 w-4" />
            )}
            {loginStatus === "logging-in" ? "Signing in..." : "Sign In"}
          </Button>
        </motion.div>
      </main>
    );
  }

  // Checking admin status
  if (adminLoading) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <Loader2
          className="animate-spin"
          style={{ color: "oklch(var(--orange))" }}
        />
      </main>
    );
  }

  // Not admin
  if (!isAdmin) {
    return (
      <main
        className="flex-1 flex items-center justify-center"
        data-ocid="admin.panel"
      >
        <div
          className="text-center p-10 rounded-2xl max-w-sm"
          style={{ background: "oklch(var(--surface))" }}
        >
          <p className="text-xl font-bold text-foreground mb-2">
            Access Denied
          </p>
          <p
            className="text-sm"
            style={{ color: "oklch(var(--text-secondary))" }}
          >
            You don't have admin privileges.
          </p>
          <Link to="/">
            <Button className="mt-4 rounded-full" data-ocid="admin.link">
              Back to Browse
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-[1400px] mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p
            className="text-sm mt-1"
            style={{ color: "oklch(var(--text-secondary))" }}
          >
            Manage your anime library
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/episodes/new">
            <Button
              variant="outline"
              className="rounded-full"
              style={{ borderColor: "oklch(var(--border))" }}
              data-ocid="admin.secondary_button"
            >
              <Plus size={16} className="mr-2" /> Add Episode
            </Button>
          </Link>
          <Link to="/admin/series/new">
            <Button
              className="rounded-full font-semibold"
              style={{ background: "oklch(var(--orange))", color: "white" }}
              data-ocid="admin.primary_button"
            >
              <Plus size={16} className="mr-2" /> Add Series
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          {
            label: "Total Series",
            value: stats
              ? stats.totalSeries.toString()
              : (series?.length.toString() ?? "0"),
            Icon: Film,
          },
          {
            label: "Total Episodes",
            value: stats ? stats.totalEpisodes.toString() : "—",
            Icon: TrendingUp,
          },
          {
            label: "Storage Used",
            value: stats ? formatBytes(stats.totalStorageUsed) : "—",
            Icon: Database,
          },
        ].map(({ label, value, Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 rounded-xl flex items-center gap-4"
            style={{ background: "oklch(var(--surface))" }}
            data-ocid={"admin.card"}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: "oklch(var(--orange) / 0.15)" }}
            >
              <Icon size={22} style={{ color: "oklch(var(--orange))" }} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p
                className="text-xs"
                style={{ color: "oklch(var(--text-dim))" }}
              >
                {label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Series Table */}
      <div
        className="rounded-xl overflow-hidden"
        style={{ background: "oklch(var(--surface))" }}
      >
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{ borderColor: "oklch(var(--border))" }}
        >
          <h2 className="font-bold text-sm uppercase tracking-widest text-foreground">
            Series Library
          </h2>
          <span className="text-xs" style={{ color: "oklch(var(--text-dim))" }}>
            {series?.length ?? 0} total
          </span>
        </div>

        {seriesLoading ? (
          <div className="p-4 space-y-3" data-ocid="admin.loading_state">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={String(i)} className="h-12 w-full" />
            ))}
          </div>
        ) : !series || series.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16"
            data-ocid="admin.empty_state"
          >
            <Film
              size={40}
              className="mb-3"
              style={{ color: "oklch(var(--text-dim))" }}
            />
            <p className="font-semibold text-foreground">No series added yet</p>
            <p
              className="text-sm mt-1"
              style={{ color: "oklch(var(--text-dim))" }}
            >
              Add your first anime series to get started
            </p>
            <Link to="/admin/series/new" className="mt-4">
              <Button
                className="rounded-full"
                style={{ background: "oklch(var(--orange))", color: "white" }}
                data-ocid="admin.primary_button"
              >
                <Plus size={16} className="mr-2" /> Add First Series
              </Button>
            </Link>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow style={{ borderColor: "oklch(var(--border))" }}>
                <TableHead className="text-foreground">Cover</TableHead>
                <TableHead className="text-foreground">Title</TableHead>
                <TableHead className="text-foreground">Genre</TableHead>
                <TableHead className="text-foreground">Year</TableHead>
                <TableHead className="text-foreground">Status</TableHead>
                <TableHead className="text-foreground text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {series.map((s, i) => {
                const coverUrl = s.coverImage
                  ? s.coverImage.getDirectURL()
                  : SAMPLE_COVER_IMAGES[i % 6];
                return (
                  <TableRow
                    key={s.id.toString()}
                    style={{ borderColor: "oklch(var(--border))" }}
                    data-ocid={"admin.row"}
                  >
                    <TableCell>
                      <img
                        src={coverUrl}
                        alt={s.title}
                        className="w-10 h-14 rounded object-cover"
                      />
                    </TableCell>
                    <TableCell>
                      <p className="font-semibold text-sm text-foreground">
                        {s.title}
                      </p>
                      <p
                        className="text-xs truncate max-w-xs"
                        style={{ color: "oklch(var(--text-dim))" }}
                      >
                        {s.description}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge
                        style={{
                          background: "oklch(var(--orange) / 0.1)",
                          color: "oklch(var(--orange))",
                          border: "none",
                        }}
                      >
                        {GENRE_LABELS[s.genre] ?? s.genre}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className="text-sm"
                      style={{ color: "oklch(var(--text-secondary))" }}
                    >
                      {s.year.toString()}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLORS[s.status] ?? ""}`}
                      >
                        {STATUS_LABELS[s.status] ?? s.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Link
                          to="/admin/series/$id/edit"
                          params={{ id: s.id.toString() }}
                        >
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0"
                            data-ocid="admin.edit_button"
                          >
                            <Edit size={14} />
                          </Button>
                        </Link>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                              data-ocid="admin.delete_button"
                            >
                              <Trash2 size={14} />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent
                            style={{
                              background: "oklch(var(--surface))",
                              borderColor: "oklch(var(--border))",
                            }}
                            data-ocid="admin.dialog"
                          >
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Series</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete "{s.title}"?
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel data-ocid="admin.cancel_button">
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(s.id, s.title)}
                                className="bg-destructive text-destructive-foreground"
                                data-ocid="admin.confirm_button"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </main>
  );
}
