import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DeleteProjectDialog } from "@/features/projects/components/DeleteProjectDialog";
import { useDeleteProject, useUpdateProject } from "@/features/projects/hooks";
import { projectSchema } from "@/features/projects/schemas";

export function ProjectSettingsPanel({ project }) {
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: project?.name || "",
      description: project?.description || "",
    },
  });

  useEffect(() => {
    if (project) {
      reset({
        name: project.name || "",
        description: project.description || "",
      });
    }
  }, [project, reset]);

  const handleSave = (values) => {
    updateProject.mutate({
      projectId: project._id,
      ...values,
    });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
          <CardDescription>
            Update the project name and description visible to all members.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleSave)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="settings-project-name">Project name</Label>
              <Input
                id="settings-project-name"
                aria-invalid={Boolean(errors.name)}
                {...register("name")}
              />
              {errors.name ? (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="settings-project-description">Description</Label>
              <Textarea
                id="settings-project-description"
                rows={4}
                aria-invalid={Boolean(errors.description)}
                {...register("description")}
              />
              {errors.description ? (
                <p className="text-xs text-destructive">
                  {errors.description.message}
                </p>
              ) : null}
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={!isDirty || updateProject.isPending}
              >
                {updateProject.isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save changes"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-destructive/35">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Permanently remove this project from Taskora. This cannot be undone.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="text-sm text-muted-foreground">
            Delete <span className="font-medium text-foreground">{project?.name}</span>{" "}
            and remove access for all members.
          </div>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => setDeleteDialogOpen(true)}
            className="shrink-0"
          >
            <Trash2 className="size-4" />
            Delete Project
          </Button>
        </CardContent>
      </Card>

      <DeleteProjectDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        project={project}
        onConfirm={() => deleteProject.mutateAsync(project._id)}
        isDeleting={deleteProject.isPending}
      />
    </div>
  );
}
